import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@app": "/src/app",
      "@pages": "/src/pages",
      "@hooks": "/src/hooks",
      "@context": "/src/context",
      "@components": "/src/components",
      "@services": "/src/services",
      "@types": "/src/types",
      "@utils": "/src/utils",
    },
  },
});

