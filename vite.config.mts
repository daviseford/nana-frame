import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { outDir: "build", target: "es2020" },
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
});
