import sharp from "sharp";
import { BUCKET, db, getSpotRow } from "@/lib/server";

export const alt = "스팟 사진";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";
export const dynamic = "force-dynamic";

// Share-preview photo. Cached no longer than the signed photo URLs (10 min, PRD §9), so a hidden spot drops out.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const row = await getSpotRow((await params).id);
  if (row?.visibility !== "published") return new Response(null, { status: 404 });
  const { data } = await db.storage.from(BUCKET).download(row.photo_path);
  if (!data) return new Response(null, { status: 404 });
  const jpeg = await sharp(Buffer.from(await data.arrayBuffer()))
    .resize(size.width, size.height, { fit: "cover" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "content-type": contentType, "cache-control": "public, max-age=600, s-maxage=600" },
  });
}
