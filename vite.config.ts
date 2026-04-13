import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const rawPort = process.env.PORT ?? "5173";
  const parsedPort = Number(rawPort);
  const port = Number.isNaN(parsedPort) || parsedPort <= 0 ? 5173 : parsedPort;
  const basePath = process.env.BASE_PATH && process.env.BASE_PATH.trim() ? process.env.BASE_PATH : "/";

  return {
    base: basePath,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
      dedupe: ["react", "react-dom"],
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
    server: {
      port,
      host: "0.0.0.0",
    },
    preview: {
      port,
      host: "0.0.0.0",
    },
  };
});
