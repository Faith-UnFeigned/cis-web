import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { prerender } from "./prerender/plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), prerender()],
    css: {
        modules: {
            localsConvention: "camelCase",
        },
    },
});
