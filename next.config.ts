import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // the case study is written in MDX (content/case-study.mdx) so it can move into rcintel.vercel.app
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({
  // tables in the case study (GitHub-flavoured markdown); named as a string for Turbopack
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
