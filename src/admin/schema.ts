import { PROJECT_CATEGORIES } from "@/data/portfolio";

export type Field =
  | {
      kind: "text";
      key: string;
      label: string;
      translatable?: boolean;
      multiline?: boolean;
      required?: boolean;
      help?: string;
    }
  | { kind: "select"; key: string; label: string; options: readonly string[] }
  | { kind: "image"; key: string; label: string; required?: boolean }
  | { kind: "file"; key: string; label: string; accept: string }
  | {
      kind: "strings";
      key: string;
      label: string;
      translatable?: boolean;
      multiline?: boolean;
    }
  | {
      kind: "objects";
      key: string;
      label: string;
      itemLabel: string;
      titleKey: string;
      fields: Field[];
      newItem: () => Record<string, unknown>;
    };

export interface Section {
  key: string;
  label: string;
  description: string;
  /** "object" edits one record; "list" edits an array of records. */
  type: "object" | "list";
  fields: Field[];
  itemLabel?: string;
  titleKey?: string;
  newItem?: () => Record<string, unknown>;
}

const experienceFields = (types: readonly string[]): Field[] => [
  {
    kind: "text",
    key: "role",
    label: "Peran / jabatan",
    translatable: true,
    required: true,
  },
  {
    kind: "text",
    key: "organization",
    label: "Organisasi / perusahaan",
    translatable: true,
    required: true,
  },
  { kind: "text", key: "location", label: "Lokasi", translatable: true },
  { kind: "text", key: "period", label: "Periode", translatable: true },
  { kind: "select", key: "type", label: "Jenis", options: types },
  {
    kind: "strings",
    key: "bullets",
    label: "Poin kontribusi",
    translatable: true,
    multiline: true,
  },
];

export const SECTIONS: Section[] = [
  {
    key: "personalInfo",
    label: "Profil & Kontak",
    description: "Nama, peran, kontak, foto profil, dan file CV.",
    type: "object",
    fields: [
      { kind: "text", key: "name", label: "Nama lengkap", required: true },
      {
        kind: "text",
        key: "shortName",
        label: "Nama singkat (navbar)",
        required: true,
      },
      {
        kind: "text",
        key: "role",
        label: "Peran / headline",
        translatable: true,
        required: true,
      },
      {
        kind: "text",
        key: "tagline",
        label: "Tagline",
        translatable: true,
        multiline: true,
      },
      {
        kind: "text",
        key: "badge",
        label: "Label kecil di atas nama",
        translatable: true,
      },
      {
        kind: "text",
        key: "portraitCaption",
        label: "Keterangan di bawah foto",
        translatable: true,
      },
      { kind: "text", key: "location", label: "Lokasi", translatable: true },
      {
        kind: "image",
        key: "portraitUrl",
        label: "Foto profil",
        required: true,
      },
      {
        kind: "file",
        key: "cvUrl",
        label: "File CV (PDF)",
        accept: "application/pdf",
      },
      { kind: "text", key: "email", label: "Email", required: true },
      { kind: "text", key: "phoneDisplay", label: "Nomor telepon (tampilan)" },
      { kind: "text", key: "phoneRaw", label: "Nomor telepon (angka saja)" },
      {
        kind: "text",
        key: "whatsappUrl",
        label: "Tautan WhatsApp",
        help: "Contoh: https://wa.me/628xxxxxxxxxx",
      },
      { kind: "text", key: "linkedinUrl", label: "Tautan LinkedIn" },
      { kind: "text", key: "linkedinHandle", label: "LinkedIn (teks)" },
      { kind: "text", key: "instagramUrl", label: "Tautan Instagram" },
      { kind: "text", key: "instagramHandle", label: "Instagram (teks)" },
    ],
  },
  {
    key: "heroMetrics",
    label: "Angka Dampak",
    description: "Kartu angka di bawah bagian Hero.",
    type: "list",
    itemLabel: "angka",
    titleKey: "label",
    newItem: () => ({ value: "", label: "", context: "" }),
    fields: [
      {
        kind: "text",
        key: "value",
        label: "Angka",
        required: true,
        help: "Contoh: 12.5M+ atau +1,067%",
      },
      {
        kind: "text",
        key: "label",
        label: "Judul",
        translatable: true,
        required: true,
      },
      { kind: "text", key: "context", label: "Keterangan", translatable: true },
    ],
  },
  {
    key: "about",
    label: "About Me",
    description: "Judul, paragraf, dan tiga pilar kekuatan.",
    type: "object",
    fields: [
      {
        kind: "text",
        key: "eyebrow",
        label: "Label bagian",
        translatable: true,
      },
      {
        kind: "text",
        key: "headline",
        label: "Judul",
        translatable: true,
        required: true,
      },
      {
        kind: "strings",
        key: "paragraphs",
        label: "Paragraf",
        translatable: true,
        multiline: true,
      },
      {
        kind: "objects",
        key: "pillars",
        label: "Pilar",
        itemLabel: "pilar",
        titleKey: "title",
        newItem: () => ({ title: "", description: "" }),
        fields: [
          {
            kind: "text",
            key: "title",
            label: "Judul",
            translatable: true,
            required: true,
          },
          {
            kind: "text",
            key: "description",
            label: "Deskripsi",
            translatable: true,
            multiline: true,
          },
        ],
      },
    ],
  },
  {
    key: "skillGroups",
    label: "Skills",
    description: "Kelompok keahlian dan isinya.",
    type: "list",
    itemLabel: "kelompok skill",
    titleKey: "category",
    newItem: () => ({ category: "", subtitle: "", items: [] }),
    fields: [
      {
        kind: "text",
        key: "category",
        label: "Nama kelompok",
        translatable: true,
        required: true,
      },
      { kind: "text", key: "subtitle", label: "Subjudul", translatable: true },
      {
        kind: "strings",
        key: "items",
        label: "Daftar skill",
        translatable: true,
      },
    ],
  },
  {
    key: "certifications",
    label: "Sertifikasi",
    description: "Lisensi dan sertifikasi profesional.",
    type: "list",
    itemLabel: "sertifikasi",
    titleKey: "title",
    newItem: () => ({ title: "", issuer: "", year: "" }),
    fields: [
      {
        kind: "text",
        key: "title",
        label: "Nama sertifikasi",
        translatable: true,
        required: true,
      },
      { kind: "text", key: "issuer", label: "Penerbit", translatable: true },
      { kind: "text", key: "year", label: "Tahun" },
    ],
  },
  {
    key: "projects",
    label: "Proyek",
    description: "Kartu proyek unggulan beserta studi kasus dan galerinya.",
    type: "list",
    itemLabel: "proyek",
    titleKey: "title",
    newItem: () => ({
      id: `project-${Date.now()}`,
      title: "",
      organization: "",
      period: "",
      category: PROJECT_CATEGORIES[0],
      summary: "",
      highlights: [],
      metrics: [],
      tools: [],
      image: "",
      gallery: [],
      links: [],
    }),
    fields: [
      {
        kind: "text",
        key: "title",
        label: "Judul proyek",
        translatable: true,
        required: true,
      },
      {
        kind: "text",
        key: "organization",
        label: "Organisasi / klien",
        translatable: true,
      },
      { kind: "text", key: "period", label: "Periode", translatable: true },
      {
        kind: "select",
        key: "category",
        label: "Kategori",
        options: PROJECT_CATEGORIES,
      },
      {
        kind: "text",
        key: "summary",
        label: "Ringkasan",
        translatable: true,
        multiline: true,
        required: true,
      },
      { kind: "image", key: "image", label: "Gambar sampul", required: true },
      {
        kind: "strings",
        key: "highlights",
        label: "Kontribusi & hasil",
        translatable: true,
        multiline: true,
      },
      {
        kind: "strings",
        key: "metrics",
        label: "Label metrik",
        translatable: true,
      },
      { kind: "strings", key: "tools", label: "Tools", translatable: true },
      {
        kind: "objects",
        key: "gallery",
        label: "Galeri",
        itemLabel: "gambar",
        titleKey: "caption",
        newItem: () => ({ src: "", caption: "" }),
        fields: [
          { kind: "image", key: "src", label: "Gambar", required: true },
          {
            kind: "text",
            key: "caption",
            label: "Keterangan",
            translatable: true,
            required: true,
          },
        ],
      },
      {
        kind: "objects",
        key: "links",
        label: "Tautan",
        itemLabel: "tautan",
        titleKey: "label",
        newItem: () => ({ label: "", url: "" }),
        fields: [
          {
            kind: "text",
            key: "label",
            label: "Teks tombol",
            translatable: true,
            required: true,
          },
          { kind: "text", key: "url", label: "URL", required: true },
        ],
      },
    ],
  },
  {
    key: "strategyDocuments",
    label: "Dokumen & Proposal",
    description: "Tautan proposal bisnis, laporan, dan materi edukasi.",
    type: "list",
    itemLabel: "dokumen",
    titleKey: "title",
    newItem: () => ({ title: "", description: "", url: "" }),
    fields: [
      {
        kind: "text",
        key: "title",
        label: "Judul",
        translatable: true,
        required: true,
      },
      {
        kind: "text",
        key: "description",
        label: "Deskripsi",
        translatable: true,
        multiline: true,
      },
      { kind: "text", key: "url", label: "URL", required: true },
    ],
  },
  {
    key: "workExperience",
    label: "Pengalaman Kerja & Akademik",
    description: "Tab Work & Academic.",
    type: "list",
    itemLabel: "pengalaman",
    titleKey: "role",
    newItem: () => ({
      role: "",
      organization: "",
      location: "",
      period: "",
      type: "Work",
      bullets: [],
    }),
    fields: experienceFields(["Work", "Academic"]),
  },
  {
    key: "organizationExperience",
    label: "Organisasi",
    description: "Tab Organizations.",
    type: "list",
    itemLabel: "organisasi",
    titleKey: "role",
    newItem: () => ({
      role: "",
      organization: "",
      location: "",
      period: "",
      type: "Organization",
      bullets: [],
    }),
    fields: experienceFields(["Organization"]),
  },
  {
    key: "communityService",
    label: "Pengabdian Masyarakat",
    description: "Tab Community Service.",
    type: "list",
    itemLabel: "kegiatan",
    titleKey: "title",
    newItem: () => ({ title: "", location: "", description: "" }),
    fields: [
      {
        kind: "text",
        key: "title",
        label: "Judul",
        translatable: true,
        required: true,
      },
      { kind: "text", key: "location", label: "Lokasi", translatable: true },
      {
        kind: "text",
        key: "description",
        label: "Deskripsi",
        translatable: true,
        multiline: true,
      },
    ],
  },
  {
    key: "education",
    label: "Pendidikan",
    description: "Riwayat pendidikan.",
    type: "list",
    itemLabel: "pendidikan",
    titleKey: "degree",
    newItem: () => ({
      degree: "",
      institution: "",
      period: "",
      gpa: "",
      focus: "",
    }),
    fields: [
      {
        kind: "text",
        key: "degree",
        label: "Gelar / program",
        translatable: true,
        required: true,
      },
      {
        kind: "text",
        key: "institution",
        label: "Institusi",
        translatable: true,
      },
      { kind: "text", key: "period", label: "Periode", translatable: true },
      { kind: "text", key: "gpa", label: "IPK", help: "Contoh: 3.90 / 4.00" },
      {
        kind: "text",
        key: "focus",
        label: "Fokus",
        translatable: true,
        multiline: true,
      },
    ],
  },
  {
    key: "achievements",
    label: "Pencapaian",
    description: "Penghargaan, beasiswa, dan kompetisi.",
    type: "list",
    itemLabel: "pencapaian",
    titleKey: "title",
    newItem: () => ({
      title: "",
      issuer: "",
      year: "",
      description: "",
      certificateImage: "",
      externalUrl: "",
    }),
    fields: [
      {
        kind: "text",
        key: "title",
        label: "Judul",
        translatable: true,
        required: true,
      },
      { kind: "text", key: "issuer", label: "Pemberi", translatable: true },
      { kind: "text", key: "year", label: "Tahun" },
      {
        kind: "text",
        key: "description",
        label: "Deskripsi",
        translatable: true,
        multiline: true,
      },
      {
        kind: "image",
        key: "certificateImage",
        label: "Gambar sertifikat (opsional)",
      },
      { kind: "text", key: "externalUrl", label: "URL dokumen (opsional)" },
    ],
  },
];
