import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Local `npm run build` leaves VITE_BASE_PATH unset, so the base stays "/"
// and `npm run preview` works. GitHub Actions sets VITE_BASE_PATH from the
// repository name. After the rename that is /my-portfolio/.
function pagesBase() {
  const fromEnv = process.env.VITE_BASE_PATH?.trim();
  if (!fromEnv || fromEnv === "/") return "/";
  const withLeading = fromEnv.startsWith("/") ? fromEnv : `/${fromEnv}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export default defineConfig({
  plugins: [react()],
  base: pagesBase(),
});
