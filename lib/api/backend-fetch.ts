import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { apiUrl } from "@/lib/url";

export async function fetchBackend(
  input: string | URL,
  init?: RequestInit,
): Promise<Response> {
  const target = input instanceof URL ? input : apiUrl(input);

  if (process.env.CLOUDFLARE_WORKER === "true") {
    const { env } = await getCloudflareContext({ async: true });
    return env.BACKEND_API.fetch(target, init);
  }

  return fetch(target, init);
}
