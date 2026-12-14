// Host side: serves the backdrop SVG to the client at /hooded-seer/scene.svg.
import { readFile } from "node:fs/promises";

export const name = "dsh-hooded-seer";
export const inject = ["webServer"];

const SCENE = new URL("../client/scene.svg", import.meta.url);

export function apply(ctx) {
  ctx.effect(() =>
    ctx.webServer.register({
      kind: "exact",
      path: "/hooded-seer/scene.svg",
      resource: async () => {
        try {
          const body = await readFile(SCENE);
          return new Response(new Uint8Array(body), {
            status: 200,
            headers: { "content-type": "image/svg+xml", "cache-control": "no-store" },
          });
        } catch {
          return new Response("Not found", { status: 404 });
        }
      },
    }),
  );
}

export default { name, inject, apply };
