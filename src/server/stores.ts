export async function countStores(db: D1Database) {
  const row = await db.prepare("SELECT count(*) AS stores FROM stores").first<{ stores: number }>();

  return row?.stores ?? 0;
}
