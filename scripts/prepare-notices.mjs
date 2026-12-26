import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

// Vite and Rolldown also emit browser code when building the app.
const packages = [
  ["react", "LICENSE"],
  ["react-dom", "LICENSE"],
  ["scheduler", "LICENSE"],
  ["zod", "LICENSE"],
  ["lucide-react", "LICENSE"],
  ["@fontsource/dm-sans", "LICENSE"],
  ["vite", "LICENSE.md"],
  ["rolldown", "LICENSE", "THIRD-PARTY-LICENSE"],
];
const notices = packages.map(([name, ...licenseFiles]) => {
  const root = `node_modules/${name}`;
  const pkg = JSON.parse(readFileSync(`${root}/package.json`, "utf8"));
  const licenses = licenseFiles.map((file) => {
    const text = readFileSync(`${root}/${file}`, "utf8").replace(
      /[ \t]+$/gm,
      "",
    );
    // The rest of Vite's file covers its own bundled build-time dependencies.
    return name === "vite"
      ? text.split("\n# Licenses of bundled dependencies")[0]
      : text;
  });
  return `${name} ${pkg.version}\n${"=".repeat(72)}\n${licenses.join("\n\n")}`;
});
writeFileSync(
  "public/third-party-notices.txt",
  "Soapbook — bundled third-party notices\nGenerated from installed dependencies; their licenses remain separate from Soapbook.\n\n" +
    notices.join("\n\n"),
);
const publicResearchRights = readFileSync(
  "docs/RESEARCH_RIGHTS.md",
  "utf8",
).replaceAll(
  "[REFERENCE_ARCHIVE](REFERENCE_ARCHIVE.md)",
  "the local reference archive",
);
writeFileSync("public/research-rights.md", publicResearchRights);
copyFileSync("LICENSE", "public/LICENSE.txt");
copyFileSync("NOTICE", "public/NOTICE.txt");
