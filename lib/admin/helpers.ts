export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function parsePage(searchParams: URLSearchParams) {
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const pageSize = Math.min(
    100,
    Math.max(5, Number(searchParams.get("pageSize") ?? 20) || 20),
  );
  return { page, pageSize, skip: (page - 1) * pageSize };
}

export async function uniqueSlug(
  base: string,
  taken: (slug: string) => Promise<boolean>,
) {
  const root = slugify(base) || "item";
  let candidate = root;
  let n = 2;
  while (await taken(candidate)) {
    candidate = `${root}-${n}`;
    n += 1;
  }
  return candidate;
}
