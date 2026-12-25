import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  base: "./",
  build: {
    // offline.mjs embeds the game as one script, without shared page chunks.
    rolldownOptions: {
      input: mode === "offline" ? "index.html" : ["index.html", "review.html"],
    },
  },
}));
