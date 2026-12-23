import { readFile } from "fs/promises";
import path from "path";
import {
  renderSitusHtml,
  situsPages,
  type SitusPageId,
} from "../../../lib/situs/pages";

// Marketing pages (/, /gallery, /pohon-keluarga, /about, /contact) are one 3D
// document. next.config.js rewrites the public URLs here; the HTML is rendered
// at build time and served as a static file.
export const dynamic = "force-static";
export const dynamicParams = false;

// Changes on every deploy, so scripts and styles can be cached forever.
const assetVersion =
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 10) ?? Date.now().toString(36);

export function generateStaticParams() {
  return Object.keys(situsPages).map((halaman) => ({ halaman }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ halaman: string }> }
) {
  const { halaman } = await params;
  if (!Object.prototype.hasOwnProperty.call(situsPages, halaman)) {
    return new Response("Not found", { status: 404 });
  }

  const template = await readFile(
    path.join(process.cwd(), "lib", "situs", "template.html"),
    "utf8"
  );
  const html = renderSitusHtml(
    template,
    halaman as SitusPageId,
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    assetVersion
  );

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
