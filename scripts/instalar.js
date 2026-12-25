#!/usr/bin/env node
// Instalador manual e sem dependências da coleção.
// Use --listar para ver as opções e as skills disponíveis.

const fs = require("fs");
const os = require("os");
const path = require("path");

const raiz = path.join(__dirname, "..");
const flags = new Set([
  "--ajuda", "--help", "--listar", "--list", "--projeto", "--project", "--tudo", "--all",
  "--agentes", "--agents", "--regras", "--rules", "--sobrescrever", "--overwrite",
]);

function listar(pasta, diretorios) {
  return fs.readdirSync(path.join(raiz, pasta), { withFileTypes: true })
    .filter((item) => diretorios ? item.isDirectory() : item.isFile() && item.name.endsWith(".md"))
    .map((item) => item.name)
    .sort();
}

function ajuda() {
  console.log([
    "",
    "Uso: node scripts/instalar.js [skill ...] [opções]",
    "  --list          list available skills without installing (alias: --listar)",
    "  --all           select every skill (alias: --tudo)",
    "  --agents        install the bundled agents (alias: --agentes)",
    "  --rules         install the bundled rules (alias: --regras)",
    "  --project       use ./.claude instead of ~/.claude (alias: --projeto)",
    "  --overwrite     allow updating existing files (alias: --sobrescrever)",
    "  --tudo          seleciona todas as skills",
    "  --agentes       instala os agentes do pacote",
    "  --regras        instala as regras do pacote",
    "  --projeto       usa ./.claude em vez de ~/.claude",
    "  --sobrescrever  permite atualizar arquivos existentes",
  ].join("\n"));
}

function existe(destino) {
  try {
    fs.lstatSync(destino);
    return true;
  } catch (erro) {
    if (erro.code === "ENOENT") return false;
    throw erro;
  }
}

function executar(args) {
  const desconhecidas = args.filter((arg) => arg.startsWith("-") && !flags.has(arg));
  if (desconhecidas.length) {
    throw new Error("Opção desconhecida: " + desconhecidas.join(", ") + ". Use --listar.");
  }

  const pedidos = [...new Set(args.filter((arg) => !arg.startsWith("-")))];
  const tudo = args.includes("--tudo") || args.includes("--all");
  const comAgentes = args.includes("--agentes") || args.includes("--agents");
  const comRegras = args.includes("--regras") || args.includes("--rules");
  const sobrescrever = args.includes("--sobrescrever") || args.includes("--overwrite");

  if (args.includes("--ajuda") || args.includes("--help")) {
    ajuda();
    return;
  }

  if (args.includes("--listar") || args.includes("--list") || (!pedidos.length && !tudo && !comAgentes && !comRegras)) {
    console.log("Skills disponíveis:\n  " + listar("skills", true).join("\n  "));
    ajuda();
    return;
  }

  const skills = tudo || pedidos.length ? listar("skills", true) : [];
  const invalidas = pedidos.filter((skill) => !skills.includes(skill));
  if (invalidas.length) {
    throw new Error("Skill não encontrada: " + invalidas.join(", ") + ". Use --listar.");
  }

  const escolhidas = tudo ? skills : pedidos;
  const agentes = comAgentes ? listar("agents", false) : [];
  const regras = comRegras ? listar("rules", false) : [];
  const destinoBase = path.join((args.includes("--projeto") || args.includes("--project")) ? process.cwd() : os.homedir(), ".claude");

  let instalados = 0;
  let preservados = 0;

  function copiar(pasta, nome, tipo, diretorio) {
    const origem = path.join(raiz, pasta, nome);
    const destino = path.join(destinoBase, pasta, nome);
    const preservar = () => {
      preservados++;
      console.log("preservado (já existe): " + destino);
    };

    if (!sobrescrever && existe(destino)) {
      preservar();
      return;
    }

    fs.mkdirSync(path.dirname(destino), { recursive: true });
    try {
      if (diretorio) {
        fs.cpSync(origem, destino, { recursive: true, force: sobrescrever, errorOnExist: !sobrescrever });
      } else {
        fs.copyFileSync(origem, destino, sobrescrever ? 0 : fs.constants.COPYFILE_EXCL);
      }
    } catch (erro) {
      if (!sobrescrever && (erro.code === "EEXIST" || erro.code === "ERR_FS_CP_EEXIST")) {
        preservar();
        return;
      }
      throw erro;
    }
    instalados++;
    console.log(tipo + ": " + destino);
  }

  for (const skill of escolhidas) copiar("skills", skill, "skill instalada", true);
  for (const agente of agentes) copiar("agents", agente, "agente instalado", false);
  for (const regra of regras) copiar("rules", regra, "regra instalada", false);

  console.log("\nDestino: " + destinoBase);
  console.log(instalados + " instalado(s), " + preservados + " preservado(s).");
  if (instalados) console.log("Reinicie o Claude Code para carregar.");
}

try {
  executar(process.argv.slice(2));
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}
