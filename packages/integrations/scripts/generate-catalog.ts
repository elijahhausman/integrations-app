import { access, readdir, writeFile, mkdir } from "node:fs/promises";
import { dirname, relative, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../src/integrations/", import.meta.url));
const output = fileURLToPath(
  new URL("../src/generated/integrations.ts", import.meta.url),
);

async function main() {
  console.log("◇ Generating integrations catalog...");

  const entries = await readdir(root, {
    withFileTypes: true,
  });

  const integrations = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const integrationPath = join(root, entry.name, "index.ts");

    try {
      await access(integrationPath);

      integrations.push({
        name: entry.name,
        path: integrationPath,
      });
    } catch {
      console.warn(`Skipping "${entry.name}": missing index.ts`);
    }
  }

  integrations.sort((a, b) => a.name.localeCompare(b.name));

  const imports = integrations.map((integration, index) => {
    const importPath = relative(dirname(output), integration.path).replace(
      /\\/g,
      "/",
    );

    return `import ${entries[index].name} from "${importPath}";`;
  });
  const exports = integrations.map((_, index) => `  ${entries[index].name},`);

  const content = [
    "/* ~ This file was auto-generated ~ */",
    "",
    ...imports,
    "",
    "export const integrations = [",
    ...exports,
    "];",
    "",
  ].join("\n");

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, content);

  console.log(
    `◆ Generated the integrations catalog (${integrations.length} ${integrations.length === 1 ? "integration" : "integrations"}).`,
  );
}

main().catch((error) => {
  console.error("Failed to generate integrations:", error);
});
