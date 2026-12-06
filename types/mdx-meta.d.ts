// The case study exports its title block as `meta`, so the page and the RCintel site can use it.
declare module "*.mdx" {
  export const meta: { title: string; subtitle: string; line: string };
}
