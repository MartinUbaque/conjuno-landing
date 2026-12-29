export function resetTokenFromSearch(searchParams) {
  return (searchParams.get("token") || "").trim();
}
