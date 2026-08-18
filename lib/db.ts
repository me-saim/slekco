export function isDatabaseConfigured() {
  const url = process.env.DATABASE_URL ?? "";
  return (
    url.startsWith("postgresql://") &&
    !url.includes("YOUR_PASSWORD") &&
    !url.includes("xxxx")
  );
}
