import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/wish-upon-2027/",
  devtools: {
    apply: "serve",
  },
  plugins: [react()],
});
