import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync("dist/" + file, "utf8");
const data = Object.fromEntries(
  readdirSync("dist/photos").map((name) => [
    name.split(".")[0],
    "data:image/webp;base64," +
      readFileSync("dist/photos/" + name).toString("base64"),
  ]),
);
const html = read("index.html")
  .replace(
    /<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/,
    (_, file) => "<style>" + read(file) + "</style>",
  )
  .replace(
    /<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/,
    (_, file) => `<script type="module">
window.offlinePhotos = ${JSON.stringify(data)};
${read(file).replaceAll("</script", "<\\/script")}
</script>`,
  );
writeFileSync("christmas.html", html);
