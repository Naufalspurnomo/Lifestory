import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "fs";
import { join } from "path";
import { renderSitusHtml, situsPages, type SitusPageId } from "../lib/situs/pages";

const root = process.cwd();
const source = (file: string) => readFileSync(join(root, file), "utf8");
const template = source("lib/situs/template.html");
const ids = Object.keys(situsPages) as SitusPageId[];

describe("3D marketing site", () => {
  it("keeps every public URL pointed at a rendered page", () => {
    const config = source("next.config.js");
    for (const id of ids) {
      expect(config).toContain(`"/situs-halaman/${id}"`);
      expect(config).toContain(`"${situsPages[id].path}"`);
    }
  });

  it("renders one visible page with no leftover placeholders", () => {
    for (const id of ids) {
      const html = renderSitusHtml(template, id, 'key"><script>');
      expect(html).not.toMatch(/\{\{/);
      expect(html).not.toContain('key"><script>');
      expect(html.match(/<main class="v" id="v-[a-z-]+">/g)).toEqual([
        `<main class="v" id="v-${id}">`,
      ]);
    }
  });

  it("loads scripts, styles and fonts from this domain, as the CSP requires", () => {
    for (const file of ["gaya.css", "ui.js", "adegan.js", "cerita.js", "efek.js"]) {
      expect(source(`public/situs/${file}`)).not.toMatch(/jsdelivr|googleapis|unpkg|cdnjs/);
    }
    expect(template).not.toMatch(/(?:src|href)="https?:\/\/(?:cdn|fonts)/);
  });

  it("references only assets that exist", () => {
    const paths = new Set(template.match(/\/situs\/[\w./-]+\.\w+/g));
    for (const file of paths) expect(existsSync(join(root, "public", file))).toBe(true);
    const css = source("public/situs/gaya.css");
    for (const [, file] of css.matchAll(/url\(((?:img|font)\/[^)]+)\)/g)) {
      expect(readdirSync(join(root, "public/situs", file.split("/")[0]))).toContain(
        file.split("/")[1]
      );
    }
  });

  it("keeps account access, sign-out and the consented contact form", () => {
    const ui = source("public/situs/ui.js");
    expect(template).toContain("/auth/login?next=%2Fapp");
    expect(ui).toContain("/api/auth/session");
    expect(ui).toContain("/api/auth/signout");
    expect(ui).toContain("/api/contact");
    expect(ui).toContain("consentAccepted:true");
    expect(ui).toContain("lifestory-locale");
  });
});
