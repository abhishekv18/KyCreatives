/*
  Pre-rendering support. Effects do not run when a page is rendered to HTML
  at build time, so pages report their <head> data here during render
  instead: usePageMeta writes the page's metadata and JsonLd adds its
  structured data. The build script reads it back for each page it writes.
  In the browser `current` stays null and nothing is collected.
*/
export const ssrHead = { current: null };
