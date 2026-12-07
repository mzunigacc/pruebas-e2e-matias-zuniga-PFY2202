import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/pruebas-e2e-matias-zuniga-PFY2202/",
  plugins: [react(), tailwindcss()],
});
