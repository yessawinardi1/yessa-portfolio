/** Minimal GitHub REST client used by the admin page to read and commit content. */

export interface RepoConfig {
  owner: string;
  repo: string;
  branch: string;
}

export interface CommitFile {
  /** Repository-relative path, e.g. "content/portfolio.json". */
  path: string;
  content: string | Blob;
}

export const CONTENT_PATH = "content/portfolio.json";

export class GitHubError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(
  token: string,
  path: string,
  init: RequestInit = {},
  accept = "application/vnd.github+json",
): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    ...init,
    // GitHub marks GET responses cacheable for 60s; a stale branch head breaks the next save.
    cache: "no-store",
    headers: {
      Accept: accept,
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!response.ok) {
    let detail = response.statusText;
    try {
      detail = (await response.json()).message ?? detail;
    } catch {
      // Non-JSON error body: keep the status text.
    }
    throw new GitHubError(response.status, detail);
  }
  return (await response.json()) as T;
}

const repoPath = ({ owner, repo }: RepoConfig) =>
  `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;

/** Confirms the token can reach the repository. */
export async function verifyAccess(config: RepoConfig, token: string) {
  await request<unknown>(token, repoPath(config));
}

export async function loadContent<T>(
  config: RepoConfig,
  token: string,
): Promise<T> {
  return request<T>(
    token,
    `${repoPath(config)}/contents/${CONTENT_PATH}?ref=${encodeURIComponent(config.branch)}`,
    {},
    "application/vnd.github.raw+json",
  );
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Writes all files in a single commit on the configured branch. */
export async function commitFiles(
  config: RepoConfig,
  token: string,
  files: CommitFile[],
  message: string,
): Promise<string> {
  const base = repoPath(config);
  const ref = await request<{ object: { sha: string } }>(
    token,
    `${base}/git/ref/heads/${encodeURIComponent(config.branch)}`,
  );
  const parentSha = ref.object.sha;
  const parent = await request<{ tree: { sha: string } }>(
    token,
    `${base}/git/commits/${parentSha}`,
  );

  const tree = [];
  for (const file of files) {
    const body =
      typeof file.content === "string"
        ? { content: file.content, encoding: "utf-8" }
        : { content: await blobToBase64(file.content), encoding: "base64" };
    const blob = await request<{ sha: string }>(token, `${base}/git/blobs`, {
      method: "POST",
      body: JSON.stringify(body),
    });
    tree.push({ path: file.path, mode: "100644", type: "blob", sha: blob.sha });
  }

  const newTree = await request<{ sha: string }>(token, `${base}/git/trees`, {
    method: "POST",
    body: JSON.stringify({ base_tree: parent.tree.sha, tree }),
  });
  const commit = await request<{ sha: string }>(token, `${base}/git/commits`, {
    method: "POST",
    body: JSON.stringify({ message, tree: newTree.sha, parents: [parentSha] }),
  });
  await request<unknown>(
    token,
    `${base}/git/refs/heads/${encodeURIComponent(config.branch)}`,
    { method: "PATCH", body: JSON.stringify({ sha: commit.sha }) },
  );
  return commit.sha;
}

/** On GitHub Pages the repository is implied by the URL. */
export function detectRepoFromLocation(): Pick<
  RepoConfig,
  "owner" | "repo"
> | null {
  const { hostname, pathname } = window.location;
  if (!hostname.endsWith(".github.io")) return null;
  const owner = hostname.split(".")[0];
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  const repo =
    !firstSegment || firstSegment === "admin" ? hostname : firstSegment;
  return { owner, repo };
}
