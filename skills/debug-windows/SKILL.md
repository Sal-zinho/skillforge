---
name: debug-windows
description: Debugs development problems on Windows: PowerShell, encoding and BOM, PATH, environment variables, paths with spaces and OneDrive, SSH. Use when a command is not found, a script stops midway, or a tool does not run from the terminal.
license: MIT
---

# Debugging on Windows

The Windows problems that eat up the most time for Brazilian developers, with the real cause and the fix that works.

## Encoding and BOM

- `Set-Content -Encoding UTF8` in PowerShell 5.1 writes a BOM at the start of the file. Tools that read the file as code or configuration can break on the first character, with an error pointing to line 1 and explaining nothing.
- To write a file without a BOM:

```powershell
[IO.File]::WriteAllText($path, $text, (New-Object System.Text.UTF8Encoding($false)))
```

- Broken accented characters in the terminal are usually a code page issue. `chcp 65001` puts the console in UTF-8 for the current session.

## PowerShell and scripts

- A script sent via stdin (`powershell -Command -`) can stop silently at the first multiline block, such as a `foreach` with braces. Scripts with blocks go in a `.ps1` file and run with `powershell -File`.
- Execution policy blocking a local script: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` fixes it for the current user, without opening up the whole system.
- A new environment variable only applies to new processes. After setting it, close and reopen the terminal and the editor. "It didn't take" is almost always an old process.
- `$env:VARIABLE` inside double quotes in a remote command can be expanded by the wrong machine. When the command crosses SSH or another shell, prefer `-EncodedCommand` or single quotes.

## Paths

- Paths with spaces always need quotes, including inside scripts and configuration files.
- The visible Desktop may be the OneDrive one (`C:\Users\<user>\OneDrive\Desktop`), not the local one. A file "saved to the Desktop" that does not show up is usually in the other folder. For a file the person needs to see and click, Downloads is the predictable place.
- A tool installed outside the PATH is not found by name. Check with `Get-Command name` and, if needed, call it by its full path or fix the user's PATH.

## Processes and services

- A background process started inside an SSH session dies when the session closes, because Windows terminates the session's process tree. Long-running work runs as a scheduled task or service, with a log file to check afterwards.
- Before saying something "is running", verify: the process exists, a recent log shows activity, and the expected result happened. A live process does not prove work was done.

## Final checklist

- [ ] Error reproduced and cause identified, not just the symptom treated
- [ ] Fix tested in a new terminal
- [ ] Generated file checked, with no BOM and no wrong path
