import { spawnSync } from "node:child_process";

const progressPath = "docs/PROGRESS.md";

const stagedDiff = spawnSync(
  "git",
  ["diff", "--cached", "--quiet", "--", progressPath],
  { stdio: "ignore" },
);

if (stagedDiff.error || ![0, 1].includes(stagedDiff.status)) {
  console.error(
    `[checkpoint] Não foi possível verificar ${progressPath} no índice do Git.`,
  );
  process.exit(1);
}

if (stagedDiff.status === 0) {
  console.error(
    `[checkpoint] Commit bloqueado: atualize e adicione ${progressPath} ao checkpoint, mesmo quando o trabalho estiver parcial.`,
  );
  process.exit(1);
}

const stagedProgress = spawnSync("git", ["show", `:${progressPath}`], {
  encoding: "utf8",
});

if (stagedProgress.error || stagedProgress.status !== 0) {
  console.error(
    `[checkpoint] Commit bloqueado: não foi possível ler a versão staged de ${progressPath}.`,
  );
  process.exit(1);
}

const requiredMarkers = [
  "## Último checkpoint de commit",
  "- **Data do checkpoint:**",
  "- **Estado do checkpoint:**",
  "- **Concluído neste checkpoint:**",
  "- **Pendente ou interrompido:**",
  "- **Verificações:**",
  "- **Próximo passo:**",
];

const missingMarkers = requiredMarkers.filter(
  (marker) => !stagedProgress.stdout.includes(marker),
);

if (missingMarkers.length > 0) {
  console.error(
    `[checkpoint] Commit bloqueado: o checkpoint staged em ${progressPath} está incompleto.`,
  );
  console.error(`Campos ausentes: ${missingMarkers.join(", ")}`);
  process.exit(1);
}

console.log(`[checkpoint] ${progressPath} contém o checkpoint deste commit.`);
