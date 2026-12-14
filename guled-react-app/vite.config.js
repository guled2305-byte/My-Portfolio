import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Project site: https://guled2305-byte.github.io/React/
// Local `npm run build` keeps base "/" so `npm run preview` works.
// GitHub Actions sets GITHUB_ACTIONS, and the built asset paths use /React/.
const onGitHubActions = process.env.GITHUB_ACTIONS === "true";
const base = process.env.VITE_BASE_PATH || (onGitHubActions ? "/React/" : "/");

export default defineConfig({
  plugins: [react()],
  base,
});
