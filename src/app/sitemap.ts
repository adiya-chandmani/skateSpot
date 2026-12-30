import type { MetadataRoute } from "next";
import { db } from "@/lib/server";
import { SITE_URL } from "@/lib/spot-rules";

export const dynamic = "force-dynamic";

// ponytail: Supabase returns at most 1,000 rows; page through (as in /api/spots) once there are more spots.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data, error } = await db
    .from("spots")
    .select("id, updated_at")
    .eq("visibility", "published")
    .order("updated_at", { ascending: false });
  if (error) throw error; // a 500 makes crawlers retry; an empty sitemap would drop every spot
  return [{ url: SITE_URL }, ...data.map((s) => ({ url: `${SITE_URL}/spot/${s.id}`, lastModified: s.updated_at }))];
}
