import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The download route reads deliverables from storage/ at runtime using a path
  // built from the database, which static analysis can't follow — so the files
  // would be left out of the serverless bundle and every download would 404.
  //
  // The key is a picomatch glob, not a literal route, so the dynamic segment's
  // brackets must be escaped. Unescaped, "[token]" parses as a character class
  // and breaks route matching for every API route.
  outputFileTracingIncludes: {
    "/api/download/\\[token\\]": ["./storage/**/*"],
  },
};

export default nextConfig;
