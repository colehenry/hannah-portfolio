import { copyFile, cp, mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("./", import.meta.url);
const destination = new URL("dist/", source);
const deployUrl = process.env.DEPLOY_PRIME_URL || process.env.URL;
const shareUrls = /(<meta property="og:(?:url|image)" content=")(\/[^"]*)/g;

await mkdir(destination, { recursive: true });
await Promise.all([
  cp(new URL("assets/", source), new URL("assets/", destination), { recursive: true }),
  ...["styles.css", "navigation.js", "portfolio.js"].map(file =>
    copyFile(new URL(file, source), new URL(file, destination))
  ),
  ...["index.html", "portfolio.html"].map(async file => {
    const html = await readFile(new URL(file, source), "utf8");
    const output = deployUrl
      ? html.replace(shareUrls, (_match, prefix, path) => prefix + new URL(path, deployUrl).href)
      : html;
    await writeFile(new URL(file, destination), output);
  })
]);
