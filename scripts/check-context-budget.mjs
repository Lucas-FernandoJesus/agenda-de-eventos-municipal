import { access, readFile, readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { posix as path } from "node:path";

const configPath = "docs/context-budget.json";
const stagedMode = process.argv.includes("--staged");

function readStagedFile(path) {
  const result = spawnSync("git", ["show", `:${path}`], {
    encoding: "utf8",
  });

  if (result.error || result.status !== 0) {
    throw new Error(`não foi possível ler a versão staged de ${path}`);
  }

  return result.stdout;
}

async function readProjectFile(path) {
  if (stagedMode) {
    return readStagedFile(path);
  }

  return readFile(path, "utf8");
}

function estimateFile(path, content, charactersPerEstimatedToken) {
  const characters = Array.from(content).length;
  const words = content.match(/\S+/gu)?.length ?? 0;
  const lines = content.length === 0 ? 0 : content.split(/\r?\n/u).length;

  return {
    path,
    characters,
    words,
    lines,
    estimatedTokens: Math.ceil(characters / charactersPerEstimatedToken),
  };
}

async function listWorkingMarkdownFiles(directory) {
  const files = [];

  async function visit(currentDirectory) {
    const entries = await readdir(currentDirectory, { withFileTypes: true });

    for (const entry of entries) {
      const entryPath = `${currentDirectory}/${entry.name}`;
      if (entry.isDirectory()) {
        await visit(entryPath);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        files.push(entryPath);
      }
    }
  }

  await visit(directory);
  return files.sort();
}

function listStagedMarkdownFiles(directory) {
  const result = spawnSync("git", ["ls-files", "--cached", "--", directory], {
    encoding: "utf8",
  });

  if (result.error || result.status !== 0) {
    throw new Error(`não foi possível listar ${directory} no índice do Git`);
  }

  return result.stdout
    .split(/\r?\n/u)
    .filter((file) => file.endsWith(".md"))
    .sort();
}

async function projectFileExists(filePath) {
  if (stagedMode) {
    const result = spawnSync("git", ["cat-file", "-e", `:${filePath}`], {
      stdio: "ignore",
    });
    return result.status === 0;
  }

  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function formatNumber(value) {
  return new Intl.NumberFormat("pt-BR").format(value);
}

function formatPercent(value) {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(value);
}

let config;

try {
  config = JSON.parse(await readProjectFile(configPath));
} catch (error) {
  console.error(`[contexto] Falha ao ler ${configPath}: ${error.message}.`);
  process.exit(1);
}

if (
  config.version !== 1 ||
  !Number.isFinite(config.charactersPerEstimatedToken) ||
  config.charactersPerEstimatedToken <= 0 ||
  !Number.isFinite(config.maximumAlwaysReadEstimatedTokens) ||
  typeof config.promptDirectory?.path !== "string" ||
  typeof config.promptDirectory?.index !== "string" ||
  !Number.isInteger(config.promptDirectory?.expectedPromptCount) ||
  !Number.isInteger(config.promptDirectory?.expectedMarkdownFileCount) ||
  !Number.isFinite(config.promptDirectory?.maxEstimatedTokensPerFile) ||
  !Array.isArray(config.forbiddenFiles) ||
  !Array.isArray(config.files)
) {
  console.error(`[contexto] Configuração inválida em ${configPath}.`);
  process.exit(1);
}

const results = [];
const errors = [];
const warnings = [];

for (const forbiddenFile of config.forbiddenFiles) {
  if (await projectFileExists(forbiddenFile)) {
    errors.push(
      `arquivo monolítico proibido após a divisão: ${forbiddenFile}.`,
    );
  }
}

for (const file of config.files) {
  if (
    typeof file.path !== "string" ||
    !["always", "on-demand"].includes(file.usage) ||
    !Number.isFinite(file.maxEstimatedTokens)
  ) {
    errors.push(`entrada inválida no manifesto: ${JSON.stringify(file)}`);
    continue;
  }

  try {
    const content = await readProjectFile(file.path);
    const estimate = estimateFile(
      file.path,
      content,
      config.charactersPerEstimatedToken,
    );
    const result = { ...file, ...estimate };
    results.push(result);

    if (result.estimatedTokens > result.maxEstimatedTokens) {
      const message =
        `${result.path}: ${formatNumber(result.estimatedTokens)} tokens estimados ` +
        `(limite ${formatNumber(result.maxEstimatedTokens)}).`;

      if (result.usage === "always") {
        errors.push(message);
      } else {
        warnings.push(message);
      }
    }
  } catch (error) {
    errors.push(`${file.path}: ${error.message}.`);
  }
}

const promptContents = new Map();

try {
  const promptFiles = stagedMode
    ? listStagedMarkdownFiles(config.promptDirectory.path)
    : await listWorkingMarkdownFiles(config.promptDirectory.path);

  if (!promptFiles.includes(config.promptDirectory.index)) {
    errors.push(`índice de prompts ausente: ${config.promptDirectory.index}.`);
  }
  if (promptFiles.length !== config.promptDirectory.expectedMarkdownFileCount) {
    errors.push(
      `quantidade de arquivos de prompt inválida: ${promptFiles.length} encontrados, ` +
        `${config.promptDirectory.expectedMarkdownFileCount} esperados.`,
    );
  }

  for (const promptPath of promptFiles) {
    const content = await readProjectFile(promptPath);
    promptContents.set(promptPath, content);
    const estimate = estimateFile(
      promptPath,
      content,
      config.charactersPerEstimatedToken,
    );
    const result = {
      path: promptPath,
      usage: "prompt",
      legacyAlwaysRead: false,
      maxEstimatedTokens: config.promptDirectory.maxEstimatedTokensPerFile,
      ...estimate,
    };
    results.push(result);

    if (result.estimatedTokens > result.maxEstimatedTokens) {
      errors.push(
        `${result.path}: ${formatNumber(result.estimatedTokens)} tokens estimados ` +
          `(limite ${formatNumber(result.maxEstimatedTokens)}).`,
      );
    }
  }

  const promptIds = [];
  for (const content of promptContents.values()) {
    for (const match of content.matchAll(/^## Prompt ([0-9]{2}[A-Z]?|R[0-9]{2}[A-Z]?) —/gmu)) {
      promptIds.push(match[1]);
    }
  }

  const duplicatedPromptIds = promptIds.filter(
    (id, index) => promptIds.indexOf(id) !== index,
  );
  if (
    promptIds.length !== config.promptDirectory.expectedPromptCount ||
    duplicatedPromptIds.length > 0
  ) {
    errors.push(
      `catálogo de prompts inválido: ${promptIds.length} encontrados, ` +
        `${config.promptDirectory.expectedPromptCount} esperados` +
        (duplicatedPromptIds.length > 0
          ? `; duplicados: ${[...new Set(duplicatedPromptIds)].join(", ")}`
          : "") +
        ".",
    );
  }

  const indexContent = promptContents.get(config.promptDirectory.index) ?? "";
  for (const promptPath of promptContents.keys()) {
    if (
      promptPath !== config.promptDirectory.index &&
      !indexContent.includes(`(${path.basename(promptPath)})`)
    ) {
      errors.push(`arquivo de prompt fora do índice: ${promptPath}.`);
    }
  }

  for (const [sourcePath, content] of promptContents) {
    for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+\.md)(?:#[^)]+)?\)/gmu)) {
      const target = path.normalize(path.join(path.dirname(sourcePath), match[1]));
      if (!promptContents.has(target)) {
        errors.push(`link interno inválido em ${sourcePath}: ${match[1]}.`);
      }
    }
  }
} catch (error) {
  errors.push(`${config.promptDirectory.path}: ${error.message}.`);
}

const alwaysReadTokens = results
  .filter((result) => result.usage === "always")
  .reduce((total, result) => total + result.estimatedTokens, 0);
const legacyAlwaysReadTokens = results
  .filter((result) => result.legacyAlwaysRead)
  .reduce((total, result) => total + result.estimatedTokens, 0);

if (alwaysReadTokens > config.maximumAlwaysReadEstimatedTokens) {
  errors.push(
    `contexto obrigatório total: ${formatNumber(alwaysReadTokens)} tokens estimados ` +
      `(limite ${formatNumber(config.maximumAlwaysReadEstimatedTokens)}).`,
  );
}

const modeLabel = stagedMode ? "índice staged do Git" : "árvore de trabalho";
console.log(
  `[contexto] Relatório: ${modeLabel}; estimativa aproximada de ` +
    `1 token para ${config.charactersPerEstimatedToken} caracteres.`,
);
console.log("");
console.log("Uso             Tokens   Limite   Arquivo");
console.log("--------------- -------- -------- ----------------------------------------");

for (const result of results.filter((item) => item.usage !== "prompt")) {
  console.log(
    `${result.usage.padEnd(15)} ` +
      `${formatNumber(result.estimatedTokens).padStart(8)} ` +
      `${formatNumber(result.maxEstimatedTokens).padStart(8)} ` +
      `${result.path}`,
  );
}

const promptResults = results.filter((result) => result.usage === "prompt");
const largestPrompt = promptResults.reduce(
  (largest, result) =>
    !largest || result.estimatedTokens > largest.estimatedTokens
      ? result
      : largest,
  null,
);

if (largestPrompt) {
  console.log("");
  console.log(
    `[contexto] Prompts: ${promptResults.length} arquivos; maior arquivo: ` +
      `${largestPrompt.path} com ${formatNumber(largestPrompt.estimatedTokens)} / ` +
      `${formatNumber(largestPrompt.maxEstimatedTokens)} tokens estimados.`,
  );
}

console.log("");
console.log(
  `[contexto] Obrigatório atual: ${formatNumber(alwaysReadTokens)} / ` +
    `${formatNumber(config.maximumAlwaysReadEstimatedTokens)} tokens estimados.`,
);

if (legacyAlwaysReadTokens > 0) {
  const estimatedSavings = Math.max(
    0,
    legacyAlwaysReadTokens - alwaysReadTokens,
  );
  const savingsPercent =
    legacyAlwaysReadTokens === 0
      ? 0
      : (estimatedSavings / legacyAlwaysReadTokens) * 100;

  console.log(
    `[contexto] Modelo anterior: ${formatNumber(legacyAlwaysReadTokens)}; ` +
      `economia potencial por atividade: ${formatNumber(estimatedSavings)} ` +
      `tokens (${formatPercent(savingsPercent)}%).`,
  );
}

if (warnings.length > 0) {
  console.warn("");
  console.warn("[contexto] Oportunidades de melhoria sem bloqueio:");
  for (const warning of warnings) {
    console.warn(`- ${warning}`);
  }
}

if (errors.length > 0) {
  console.error("");
  console.error("[contexto] Verificação reprovada:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("");
console.log("[contexto] Verificação aprovada.");
