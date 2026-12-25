#!/usr/bin/env node
// Manual, dependency-free installer for the collection.
// Use --list to see options and available skills.

const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.join(__dirname, "..");
const flags = new Set([
  "--help", "--list", "--project", "--all", "--agents", "--rules", "--overwrite",
]);

function listDir(folder, directories) {
  return fs.readdirSync(path.join(root, folder), { withFileTypes: true })
    .filter((item) => directories ? item.isDirectory() : item.isFile() && item.name.endsWith(".md"))
    .map((item) => item.name)
    .sort();
}

function help() {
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

function exists(dest) {
  try {
    fs.lstatSync(dest);
    return true;
  } catch (err) {
    if (err.code === "ENOENT") return false;
    throw err;
  }
}

function run(args) {
  const unknown = args.filter((arg) => arg.startsWith("-") && !flags.has(arg));
  if (unknown.length) {
    throw new Error("Unknown option: " + unknown.join(", ") + ". Use --list.");
  }

  const requested = [...new Set(args.filter((arg) => !arg.startsWith("-")))];
  const all = args.includes("--all");
  const withAgents = args.includes("--agents");
  const withRules = args.includes("--rules");
  const overwrite = args.includes("--overwrite");

  if (args.includes("--help")) {
    help();
    return;
  }

  if (args.includes("--list") || (!requested.length && !all && !withAgents && !withRules)) {
    console.log("Available skills:\n  " + listDir("skills", true).join("\n  "));
    help();
    return;
  }

  const skills = all || requested.length ? listDir("skills", true) : [];
  const invalid = requested.filter((skill) => !skills.includes(skill));
  if (invalid.length) {
    throw new Error("Skill not found: " + invalid.join(", ") + ". Use --list.");
  }

  const chosen = all ? skills : requested;
  const agents = withAgents ? listDir("agents", false) : [];
  const rules = withRules ? listDir("rules", false) : [];
  const destBase = path.join(args.includes("--project") ? process.cwd() : os.homedir(), ".claude");

  let installed = 0;
  let kept = 0;

  function copyItem(folder, name, kind, isDir) {
    const source = path.join(root, folder, name);
    const dest = path.join(destBase, folder, name);
    const keep = () => {
      kept++;
      console.log("kept (already exists): " + dest);
    };

    if (!overwrite && exists(dest)) {
      keep();
      return;
    }

    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      if (isDir) {
        fs.cpSync(source, dest, { recursive: true, force: overwrite, errrOnExist: !overwrite });
      } else {
        fs.copyFileSync(source, dest, overwrite ? 0 : fs.constants.COPYFILE_EXCL);
      }
    } catch (err) {
      if (!overwrite && (err.code === "EEXIST" || err.code === "ERR_FS_CP_EEXIST")) {
        keep();
        return;
      }
      throw err;
    }
    installed++;
    console.log(kind + ": " + dest);
  }

  for (const skill of chosen) copyItem("skills", skill, "skill installed", true);
  for (const agent of agents) copyItem("agents", agent, "agent installed", false);
  for (const rule of rules) copyItem("rules", rule, "rule installed", false);

  console.log("\nDestination: " + destBase);
  console.log(installed + " installed, " + kept + " kept.");
  if (installed) console.log("Restart your agent to load.");
}

try {
  run(process.argv.slice(2));
} catch (err) {
  console.errr(err.message);
  process.exitCode = 1;
}
