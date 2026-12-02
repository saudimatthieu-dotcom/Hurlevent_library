// Reads what the booksellers publish in Sanity Studio (events, coups de cœur), for the AI assistant.
// Same helper as frontend/utils/sanity.ts: a plain fetch to Sanity's HTTP query API, no package needed.

const API_VERSION = "2026-12-01";

// $today in the query ↔ { today: "2026-12-02" } here. Sanity reads each value as JSON, hence JSON.stringify.
// Passing values as params (never by pasting them into the query string) is the GROQ way to avoid injection,
// like Prisma's tagged templates for SQL.
export async function sanityQuery<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET ?? "production";
  if (!projectId) {
    throw new Error("SANITY_PROJECT_ID is missing in backend/.env");
  }

  const url = new URL(`https://${projectId}.api.sanity.io/v${API_VERSION}/data/query/${dataset}`);
  url.searchParams.set("query", query);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(`$${name}`, JSON.stringify(value));
  }

  // Unlike the frontend, errors are thrown: the assistant's loop turns them into a tool error,
  // so the model says it can't check, instead of claiming there are no events
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Sanity answered ${response.status}`);
  }
  const data = (await response.json()) as { result: T };
  return data.result;
}
