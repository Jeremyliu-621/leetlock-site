// Inlines a JSON-LD structured-data block into the static HTML. Server
// component on purpose: the <script> must be present in the exported
// out/**/index.html so crawlers and AI fetchers that don't run JS still see it.
// See research/03-structured-data-schema.md for what we mark up and why.

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // The data is authored by us (no user input), so this is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
