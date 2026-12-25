#!/usr/bin/env node
// Manual, dependency-free installer for the collection.
// Use --list to see options and available skills.

const fs = require("fs");
const os = require("os");
const path = require("path");

const raiz = path.join(__dirname, "..");
const flags = new Set([
  "--help", "--list", "--project", "--all", "--agents", "--rules", "--overwrite",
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
    "Usage: node scripts/install.js [skill ...] [options]",
    "  --list          list available skills without installing",
    "  --all           select every skill",
    "  --agents        install the bundled agents",
    "  --rules         install the bundled rules",
    "  --project       use ./.claude instead of ~/.claude",
    "  --overwrite     allow updating existing files",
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
    throw new Error("Unknown option: " + desconhecidas.join(", ") + ". Use --list.");
  }

  const pedidos = [...new Set(args.filter((arg) => !arg.startsWith("-")))];
  const tudo = args.includes("--all");
  const comAgentes = args.includes("--agents");
  const comRegras = args.includes("--rules");
  const sobrescrever = args.includes("--overwrite");

  if (args.includes("--help")) {
    ajuda();
    return;
  }

  if (args.includes("--list") || (!pedidos.length && !tudo && !comAgentes && !comRegras)) {
    console.log(Available skills:\n  " + listar("skills", true).join("\n  "));
    ajuda();
    return;
  }

  const skills = tudo || pedidos.length ? listar("skills", true) : [];
  const invalidas = pedidos.filter((skill) => !skills.includes(skill));
  if (invalidas.length) {
    throw new Error("Skill not found: " + invalidas.join(", ") + ". Use --list.");
  }

  const escolhidas = tudo ? skills : pedidos;
  const agentes = comAgentes ? listar("agents", false) : [];
  const regras = comRegras ? listar("rules", false) : [];
  const destinoBase = path.join(args.includes("--project") ? process.cwd() : os.homedir(), ".claude");

  let instalados = 0;
  let preservados = 0;

  function copiar(pasta, nome, tipo, diretorio) {
    const origem = path.join(raiz, pasta, nome);
    const destino = path.join(destinoBase, pasta, nome);
    const preservar = () => {
      preservados++;
      console.log(kept (already exists): " + destino);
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

  for (const skill of escolhidas) copiar("skills", skill, "skill installed", true);
  for (const agente of agentes) copiar("agents", agente, "agent installed", false);
  for (const regra of regras) copiar("rules", regra, "rule installed", false);

  console.log(\nDestination: " + destinoBase);
  console.log(instalados +  installed, " + preservados + " kept.");
  if (instalados) console.log("Restart your agent to load.");
}

try {
  executar(process.argv.slice(2));
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
}
