import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

const isFr = process.env.NEXT_PUBLIC_LOCALE === "fr";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML for GitHub Pages. The French build is served from /fr.
  output: "export",
  basePath: isFr ? "/fr" : "",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    unoptimized: true,
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
