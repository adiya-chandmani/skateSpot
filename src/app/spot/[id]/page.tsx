import type { Metadata } from "next";
import SpotDetail from "@/components/SpotDetail";
import { getSpotRow } from "@/lib/server";
import { spotSummary } from "@/lib/spot-rules";

type Props = { params: Promise<{ id: string }> };

const publicSpot = async ({ params }: Props) => {
  const row = await getSpotRow((await params).id);
  return row?.visibility === "published" ? row : null;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const spot = await publicSpot(props);
  // hidden, deleted and missing look the same (PRD §4)
  if (!spot) return { title: "이용할 수 없는 스팟 — SPOTSK8r", robots: { index: false } };
  const title = `${spot.name} — SPOTSK8r`;
  const description = spotSummary(spot);
  const url = `/spot/${spot.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "SPOTSK8r", locale: "ko_KR", type: "article" },
  };
}

export default async function SpotPage(props: Props) {
  const { id } = await props.params;
  const row = await publicSpot(props);
  // Pick public fields only: created_by and photo_path must not reach the browser.
  const initial = row
    ? {
        id: row.id,
        name: row.name,
        description: row.description,
        types: row.types,
        lat: row.lat,
        lng: row.lng,
        updated_at: row.updated_at,
        isOwner: false,
      }
    : undefined;
  // No row: the client still asks the API, because an author may open their own hidden spot.
  return <SpotDetail key={id} id={id} initial={initial} />;
}
