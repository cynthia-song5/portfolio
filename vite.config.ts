import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Lovable publishes your app at the domain root ("/").
  // GitHub Pages often serves from a sub-path like "/portfolio/".
  // GitHub Actions sets GITHUB_ACTIONS=true, so we can auto-detect GH Pages builds.
  const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

  return {
    base: isGitHubPagesBuild ? "/portfolio/" : "/",
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
