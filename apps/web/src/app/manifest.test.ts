/// <reference types="vitest/globals" />
import { readFileSync } from "node:fs";
import path from "node:path";

import manifest from "@/app/manifest";

describe("web app manifest", () => {
  it("describes VIGIE as an installable standalone app", () => {
    const value = manifest();

    expect(value.name).toBe("VIGIE");
    expect(value.short_name).toBe("VIGIE");
    expect(value.display).toBe("standalone");
    expect(value.start_url).toBe("/");
    expect(value.scope).toBe("/");
    expect(value.icons?.map((icon) => icon.sizes)).toEqual(["192x192", "512x512", "512x512"]);
    expect(value.icons?.some((icon) => icon.purpose === "maskable")).toBe(true);
  });

  it("keeps the service worker off API requests", () => {
    const source = readFileSync(path.resolve(__dirname, "../../public/sw.js"), "utf8");

    expect(source).toContain('url.pathname.startsWith("/api/")');
    expect(source).toContain("/offline.html");
    expect(source).toContain('request.method !== "GET"');
  });
});
