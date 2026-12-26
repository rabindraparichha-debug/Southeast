import { jsonLdText } from '@tiffin/core';

/** Structured data for search engines (schema.org JSON-LD), escaped so it cannot close its script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(data) }} />;
}
