"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  ExternalLink,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { assetUrl, PortfolioContent, RAW_CONTENT } from "@/data/portfolio";
import {
  commitFiles,
  CONTENT_PATH,
  detectRepoFromLocation,
  GitHubError,
  loadContent,
  RepoConfig,
  verifyAccess,
} from "./github";
import { Field, Section, SECTIONS } from "./schema";

const TOKEN_KEY = "portfolio-admin-token";
const REPO_KEY = "portfolio-admin-repo";
const MAX_IMAGE_SIDE = 1600;

type Json = Record<string, unknown>;

interface EditorContextValue {
  translations: Record<string, string>;
  setTranslation: (english: string, indonesian: string) => void;
  renameTranslation: (from: string, to: string) => void;
  pendingFiles: Record<string, { blob: Blob; previewUrl: string }>;
  addFile: (sitePath: string, blob: Blob) => void;
}

const EditorContext = createContext<EditorContextValue | null>(null);

function useEditor() {
  const context = useContext(EditorContext);
  if (!context) throw new Error("EditorContext is missing");
  return context;
}

function slugify(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "file"
  );
}

/** Downscales large images and converts them to WebP to keep the site light. */
async function prepareImage(
  file: File,
): Promise<{ blob: Blob; extension: string }> {
  const original = {
    blob: file,
    extension: file.name.split(".").pop() || "png",
  };
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(
      1,
      MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas
      .getContext("2d")
      ?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.85),
    );
    return blob && blob.type === "image/webp"
      ? { blob, extension: "webp" }
      : original;
  } catch {
    return original;
  }
}

function describeError(error: unknown) {
  if (error instanceof GitHubError) {
    if (error.status === 401)
      return "Token tidak valid atau sudah kedaluwarsa.";
    if (error.status === 403)
      return "Token tidak punya izin menulis ke repo ini. Pastikan izin Contents: Read and write.";
    if (error.status === 404)
      return "Repo atau file konten tidak ditemukan, atau token tidak punya akses ke repo ini.";
    if (error.status === 409 || error.status === 422)
      return "Konten di GitHub berubah sejak dimuat. Muat ulang halaman lalu simpan lagi.";
    return `GitHub menolak permintaan (${error.status}): ${error.message}`;
  }
  return "Tidak bisa terhubung ke GitHub. Periksa koneksi internet Anda.";
}

/** Every string in the content except the translations map itself. */
function collectStrings(value: unknown, into: Set<string>) {
  if (typeof value === "string") into.add(value);
  else if (Array.isArray(value))
    value.forEach((item) => collectStrings(item, into));
  else if (value && typeof value === "object")
    Object.values(value).forEach((item) => collectStrings(item, into));
}

function validate(
  fields: Field[],
  record: Json,
  where: string,
  errors: string[],
) {
  for (const field of fields) {
    const value = record[field.key];
    if (
      (field.kind === "text" || field.kind === "image") &&
      field.required &&
      !value
    )
      errors.push(`${where}: "${field.label}" wajib diisi.`);
    if (field.kind === "objects")
      ((value as Json[]) ?? []).forEach((item, index) =>
        validate(
          field.fields,
          item,
          `${where} › ${field.label} ${index + 1}`,
          errors,
        ),
      );
  }
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0A3D7A] focus:outline-none focus:ring-2 focus:ring-[#0A3D7A]/20";
const smallButton =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0A3D7A]/40 hover:text-[#0A3D7A] disabled:opacity-40";

function TextInput({
  value,
  onChange,
  multiline,
  translatable,
  ariaLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  translatable?: boolean;
  ariaLabel: string;
}) {
  const { translations, setTranslation, renameTranslation } = useEditor();
  const Control = multiline ? "textarea" : "input";
  const english = (
    <Control
      aria-label={translatable ? `${ariaLabel} (English)` : ariaLabel}
      className={inputClass}
      rows={multiline ? 3 : undefined}
      value={value}
      onChange={(event) => {
        if (translatable) renameTranslation(value, event.target.value);
        onChange(event.target.value);
      }}
    />
  );
  if (!translatable) return english;
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      <div>
        <span className="mb-1 block text-[11px] font-semibold text-slate-500">
          EN
        </span>
        {english}
      </div>
      <div>
        <span className="mb-1 block text-[11px] font-semibold text-slate-500">
          ID
        </span>
        <Control
          aria-label={`${ariaLabel} (Indonesia)`}
          className={inputClass}
          rows={multiline ? 3 : undefined}
          value={translations[value] ?? ""}
          placeholder={value ? "Kosong = pakai teks English" : ""}
          disabled={!value}
          onChange={(event) => setTranslation(value, event.target.value)}
        />
      </div>
    </div>
  );
}

function ListControls({
  index,
  count,
  onMove,
  onRemove,
  label,
}: {
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  label: string;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        className={smallButton}
        disabled={index === 0}
        onClick={() => onMove(index - 1)}
        aria-label={`Naikkan ${label}`}
      >
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={smallButton}
        disabled={index === count - 1}
        onClick={() => onMove(index + 1)}
        aria-label={`Turunkan ${label}`}
      >
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${smallButton} hover:border-red-300 hover:text-red-600`}
        onClick={() => {
          if (window.confirm(`Hapus ${label}?`)) onRemove();
        }}
        aria-label={`Hapus ${label}`}
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function move<T>(list: T[], from: number, to: number) {
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

function FileField({
  field,
  value,
  onChange,
}: {
  field: Extract<Field, { kind: "image" | "file" }>;
  value: string;
  onChange: (value: string) => void;
}) {
  const { pendingFiles, addFile } = useEditor();
  const isImage = field.kind === "image";
  const preview = value
    ? (pendingFiles[value]?.previewUrl ?? assetUrl(value))
    : "";

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (isImage) {
      const { blob, extension } = await prepareImage(file);
      const path = `/images/uploads/${Date.now()}-${slugify(file.name)}.${extension}`;
      addFile(path, blob);
      onChange(path);
    } else {
      const path = `/docs/${slugify(file.name)}.pdf`;
      addFile(path, file);
      onChange(path);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {isImage && preview && (
        // eslint-disable-next-line @next/next/no-img-element -- preview of a local, not yet published file
        <img
          src={preview}
          alt=""
          className="h-20 w-20 rounded-lg border border-slate-200 object-cover"
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs text-slate-500">
          {value || "Belum ada file"}
          {value && pendingFiles[value] && " (baru, belum disimpan)"}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <label className={`${smallButton} cursor-pointer`}>
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {value ? "Ganti file" : "Unggah file"}
            <input
              type="file"
              className="sr-only"
              accept={isImage ? "image/*" : field.accept}
              onChange={(event) => {
                void handleFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </label>
          {!isImage && value && (
            <a
              className={smallButton}
              href={preview}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Buka
            </a>
          )}
          {isImage && !field.required && value && (
            <button
              type="button"
              className={smallButton}
              onClick={() => onChange("")}
            >
              Hapus gambar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ObjectList({
  items,
  fields,
  itemLabel,
  titleKey,
  newItem,
  onChange,
}: {
  items: Json[];
  fields: Field[];
  itemLabel: string;
  titleKey: string;
  newItem: () => Json;
  onChange: (items: Json[]) => void;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const title = String(item[titleKey] || `(${itemLabel} baru)`);
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-semibold text-slate-900"
              >
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`}
                  aria-hidden="true"
                />
                <span className="truncate">
                  {index + 1}. {title}
                </span>
              </button>
              <ListControls
                index={index}
                count={items.length}
                label={`${itemLabel} "${title}"`}
                onMove={(to) => {
                  onChange(move(items, index, to));
                  setOpenIndex(isOpen ? to : null);
                }}
                onRemove={() => {
                  onChange(items.filter((_, i) => i !== index));
                  setOpenIndex(null);
                }}
              />
            </div>
            {isOpen && (
              <div className="border-t border-slate-200 p-4">
                <RecordEditor
                  fields={fields}
                  record={item}
                  onChange={(next) =>
                    onChange(items.map((it, i) => (i === index ? next : it)))
                  }
                />
              </div>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className={smallButton}
        onClick={() => {
          onChange([...items, newItem()]);
          setOpenIndex(items.length);
        }}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        Tambah {itemLabel}
      </button>
    </div>
  );
}

function RecordEditor({
  fields,
  record,
  onChange,
}: {
  fields: Field[];
  record: Json;
  onChange: (record: Json) => void;
}) {
  const set = (key: string, value: unknown) =>
    onChange({ ...record, [key]: value });

  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.key}>
          <p className="mb-1.5 text-sm font-semibold text-slate-800">
            {field.label}
            {"required" in field && field.required && (
              <span className="text-red-600"> *</span>
            )}
          </p>
          {field.kind === "text" && (
            <>
              <TextInput
                ariaLabel={field.label}
                value={String(record[field.key] ?? "")}
                multiline={field.multiline}
                translatable={field.translatable}
                onChange={(value) => set(field.key, value)}
              />
              {field.help && (
                <p className="mt-1 text-xs text-slate-500">{field.help}</p>
              )}
            </>
          )}
          {field.kind === "select" && (
            <select
              aria-label={field.label}
              className={inputClass}
              value={String(record[field.key] ?? "")}
              onChange={(event) => set(field.key, event.target.value)}
            >
              {field.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
          {(field.kind === "image" || field.kind === "file") && (
            <FileField
              field={field}
              value={String(record[field.key] ?? "")}
              onChange={(value) => set(field.key, value)}
            />
          )}
          {field.kind === "strings" && (
            <StringList
              field={field}
              items={(record[field.key] as string[]) ?? []}
              onChange={(items) => set(field.key, items)}
            />
          )}
          {field.kind === "objects" && (
            <ObjectList
              items={(record[field.key] as Json[]) ?? []}
              fields={field.fields}
              itemLabel={field.itemLabel}
              titleKey={field.titleKey}
              newItem={field.newItem}
              onChange={(items) => set(field.key, items)}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function StringList({
  field,
  items,
  onChange,
}: {
  field: Extract<Field, { kind: "strings" }>;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <TextInput
              ariaLabel={`${field.label} ${index + 1}`}
              value={item}
              multiline={field.multiline}
              translatable={field.translatable}
              onChange={(value) =>
                onChange(items.map((it, i) => (i === index ? value : it)))
              }
            />
          </div>
          <div className={field.translatable ? "pt-5" : ""}>
            <ListControls
              index={index}
              count={items.length}
              label={`${field.label} ${index + 1}`}
              onMove={(to) => onChange(move(items, index, to))}
              onRemove={() => onChange(items.filter((_, i) => i !== index))}
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        className={smallButton}
        onClick={() => onChange([...items, ""])}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        Tambah
      </button>
    </div>
  );
}

function SectionEditor({
  section,
  content,
  onChange,
}: {
  section: Section;
  content: PortfolioContent;
  onChange: (value: unknown) => void;
}) {
  const value = (content as unknown as Json)[section.key];
  return (
    <section className="min-w-0">
      <h2 className="text-xl font-bold text-slate-900">{section.label}</h2>
      <p className="mt-1 text-sm text-slate-600">{section.description}</p>
      <div className="mt-6">
        {section.type === "object" ? (
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
            <RecordEditor
              fields={section.fields}
              record={value as Json}
              onChange={onChange}
            />
          </div>
        ) : (
          <ObjectList
            items={value as Json[]}
            fields={section.fields}
            itemLabel={section.itemLabel ?? "item"}
            titleKey={section.titleKey ?? "title"}
            newItem={section.newItem ?? (() => ({}))}
            onChange={onChange}
          />
        )}
      </div>
    </section>
  );
}

function readStoredRepo(): RepoConfig {
  const detected = detectRepoFromLocation();
  let stored: Partial<RepoConfig> = {};
  try {
    stored = JSON.parse(window.localStorage.getItem(REPO_KEY) ?? "{}");
  } catch {
    // Ignore unreadable storage.
  }
  return {
    owner: detected?.owner ?? stored.owner ?? "",
    repo: detected?.repo ?? stored.repo ?? "",
    branch: stored.branch ?? "main",
  };
}

function LoginScreen({
  onConnect,
  onPreview,
}: {
  onConnect: (
    config: RepoConfig,
    token: string,
    remember: boolean,
  ) => Promise<void>;
  onPreview: () => void;
}) {
  const repoIsDetected = detectRepoFromLocation() !== null;
  const [config, setConfig] = useState<RepoConfig>(readStoredRepo);
  const [token, setToken] = useState("");
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <h1 className="text-2xl font-bold text-slate-900">Admin Portofolio</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Masukkan token GitHub pribadi Anda untuk mengedit konten. Token hanya
        dikirim ke GitHub dan tidak pernah disimpan di website ini.
      </p>
      <form
        className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError("");
          try {
            await onConnect(config, token.trim(), remember);
          } catch (caught) {
            setError(describeError(caught));
          } finally {
            setBusy(false);
          }
        }}
      >
        {!repoIsDetected && (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-800">
              Username GitHub
              <input
                className={`${inputClass} mt-1.5 font-normal`}
                required
                value={config.owner}
                onChange={(event) =>
                  setConfig({ ...config, owner: event.target.value.trim() })
                }
              />
            </label>
            <label className="block text-sm font-semibold text-slate-800">
              Nama repo
              <input
                className={`${inputClass} mt-1.5 font-normal`}
                required
                value={config.repo}
                onChange={(event) =>
                  setConfig({ ...config, repo: event.target.value.trim() })
                }
              />
            </label>
          </div>
        )}
        <label className="block text-sm font-semibold text-slate-800">
          Token GitHub
          <input
            type="password"
            autoComplete="off"
            className={`${inputClass} mt-1.5 font-normal`}
            required
            value={token}
            onChange={(event) => setToken(event.target.value)}
          />
        </label>
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            className="mt-0.5"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <span>
            Ingat token di browser ini. Jangan centang di komputer bersama.
          </span>
        </label>
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-[#0A3D7A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#072D5C] disabled:opacity-60"
        >
          {busy ? "Menghubungkan…" : "Masuk"}
        </button>
        <button
          type="button"
          onClick={onPreview}
          className="w-full rounded-lg px-4 py-2 text-sm font-semibold text-[#0A3D7A] hover:bg-[#EEF4FC]"
        >
          Lihat editor tanpa masuk (tidak bisa menyimpan)
        </button>
      </form>
      <div className="mt-6 text-sm leading-relaxed text-slate-600">
        <p className="font-semibold text-slate-800">Cara membuat token</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>
            Buka{" "}
            <a
              className="font-semibold text-[#0A3D7A] underline"
              href="https://github.com/settings/personal-access-tokens/new"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub › Fine-grained tokens › Generate new token
            </a>
            .
          </li>
          <li>
            Repository access: pilih &quot;Only select repositories&quot;, lalu
            repo portofolio ini.
          </li>
          <li>
            Permissions › Repository › Contents: pilih &quot;Read and
            write&quot;.
          </li>
          <li>Klik Generate token, lalu salin token ke kolom di atas.</li>
        </ol>
      </div>
    </main>
  );
}

export function AdminApp() {
  const [session, setSession] = useState<{
    config: RepoConfig;
    token: string;
  } | null>(null);
  const [previewOnly, setPreviewOnly] = useState(false);
  const [content, setContent] = useState<PortfolioContent>(RAW_CONTENT);
  const [pendingFiles, setPendingFiles] = useState<
    EditorContextValue["pendingFiles"]
  >({});
  const [activeKey, setActiveKey] = useState(SECTIONS[0].key);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{
    tone: "ok" | "error";
    lines: string[];
  } | null>(null);
  const [restoring, setRestoring] = useState(
    () => window.localStorage.getItem(TOKEN_KEY) !== null,
  );

  const openSession = (
    config: RepoConfig,
    token: string,
    loaded: PortfolioContent,
  ) => {
    setContent(loaded);
    setSession({ config, token });
    setPreviewOnly(false);
    setDirty(false);
  };

  const connect = async (
    config: RepoConfig,
    token: string,
    remember: boolean,
  ) => {
    await verifyAccess(config, token);
    const loaded = await loadContent<PortfolioContent>(config, token);
    window.localStorage.setItem(REPO_KEY, JSON.stringify(config));
    if (remember) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
    openSession(config, token, loaded);
  };

  // Resume a remembered session once on load.
  useEffect(() => {
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token) return;
    const config = readStoredRepo();
    let cancelled = false;
    loadContent<PortfolioContent>(config, token)
      .then((loaded) => {
        if (!cancelled) openSession(config, token, loaded);
      })
      .catch(() => window.localStorage.removeItem(TOKEN_KEY))
      .finally(() => {
        if (!cancelled) setRestoring(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const editor = useMemo<EditorContextValue>(() => {
    const updateTranslations = (
      change: (translations: Record<string, string>) => Record<string, string>,
    ) => {
      setContent((prev) => ({
        ...prev,
        translations: change(prev.translations),
      }));
      setDirty(true);
    };
    return {
      translations: content.translations,
      pendingFiles,
      setTranslation: (english, indonesian) =>
        updateTranslations((translations) => ({
          ...translations,
          [english]: indonesian,
        })),
      renameTranslation: (from, to) =>
        updateTranslations((translations) =>
          translations[from] && !translations[to]
            ? { ...translations, [to]: translations[from] }
            : translations,
        ),
      addFile: (sitePath, blob) =>
        setPendingFiles((prev) => ({
          ...prev,
          [sitePath]: { blob, previewUrl: URL.createObjectURL(blob) },
        })),
    };
  }, [content.translations, pendingFiles]);

  const save = async () => {
    if (!session) return;
    const errors: string[] = [];
    for (const section of SECTIONS) {
      const value = (content as unknown as Json)[section.key];
      if (section.type === "object")
        validate(section.fields, value as Json, section.label, errors);
      else
        (value as Json[]).forEach((item, index) =>
          validate(
            section.fields,
            item,
            `${section.label} ${index + 1}`,
            errors,
          ),
        );
    }
    if (errors.length > 0) {
      setNotice({ tone: "error", lines: errors.slice(0, 8) });
      return;
    }

    const { translations, ...data } = content;
    const used = new Set<string>();
    collectStrings(data, used);
    const cleaned: PortfolioContent = {
      ...content,
      translations: Object.fromEntries(
        Object.entries(translations).filter(
          ([key, value]) => used.has(key) && value.trim(),
        ),
      ),
    };
    const files = [
      { path: CONTENT_PATH, content: JSON.stringify(cleaned, null, 2) + "\n" },
      ...Object.entries(pendingFiles)
        .filter(([path]) => used.has(path))
        .map(([path, file]) => ({ path: `public${path}`, content: file.blob })),
    ];

    setSaving(true);
    setNotice(null);
    try {
      await commitFiles(
        session.config,
        session.token,
        files,
        "content: update portfolio from admin page",
      );
      setContent(cleaned);
      setPendingFiles({});
      setDirty(false);
      setNotice({
        tone: "ok",
        lines: [
          "Tersimpan. Perubahan tampil di portofolio publik dalam sekitar 1–2 menit.",
        ],
      });
    } catch (caught) {
      setNotice({ tone: "error", lines: [describeError(caught)] });
    } finally {
      setSaving(false);
    }
  };

  const logout = () => {
    if (dirty && !window.confirm("Ada perubahan yang belum disimpan. Keluar?"))
      return;
    window.localStorage.removeItem(TOKEN_KEY);
    setSession(null);
    setPreviewOnly(false);
    setContent(RAW_CONTENT);
    setPendingFiles({});
    setDirty(false);
    setNotice(null);
  };

  if (restoring) return <p className="p-10 text-sm text-slate-600">Memuat…</p>;
  if (!session && !previewOnly)
    return (
      <LoginScreen onConnect={connect} onPreview={() => setPreviewOnly(true)} />
    );

  const activeSection =
    SECTIONS.find((section) => section.key === activeKey) ?? SECTIONS[0];

  return (
    <EditorContext.Provider value={editor}>
      <div className="min-h-screen bg-[#F4F6FA]">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
            <div>
              <h1 className="text-base font-bold text-slate-900">
                Admin Portofolio
              </h1>
              <p className="text-xs text-slate-500">
                {session
                  ? `${session.config.owner}/${session.config.repo}`
                  : "Mode lihat saja: perubahan tidak bisa disimpan"}
                {dirty && " · ada perubahan belum disimpan"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                className={smallButton}
                href={assetUrl("/")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Lihat portofolio
              </a>
              <button type="button" className={smallButton} onClick={logout}>
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Keluar
              </button>
              <button
                type="button"
                onClick={save}
                disabled={!session || !dirty || saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A3D7A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#072D5C] disabled:opacity-40"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                {saving ? "Menyimpan…" : "Simpan & terbitkan"}
              </button>
            </div>
          </div>
          {notice && (
            <div
              role={notice.tone === "error" ? "alert" : "status"}
              className={`px-5 py-2 text-sm ${notice.tone === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}
            >
              <div className="mx-auto max-w-6xl">
                {notice.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-5 py-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <nav
            aria-label="Bagian konten"
            className="flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible"
          >
            {SECTIONS.map((section) => (
              <button
                key={section.key}
                type="button"
                aria-current={section.key === activeSection.key}
                onClick={() => setActiveKey(section.key)}
                className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                  section.key === activeSection.key
                    ? "bg-[#0A3D7A] text-white"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
          <SectionEditor
            key={activeSection.key}
            section={activeSection}
            content={content}
            onChange={(value) => {
              setContent((prev) => ({ ...prev, [activeSection.key]: value }));
              setDirty(true);
            }}
          />
        </div>
      </div>
    </EditorContext.Provider>
  );
}
