$ErrorActionPreference = 'Stop'
$taskRoot = $PSScriptRoot
$taskRuntime = Join-Path $taskRoot '.runtime'
$taskNode = (Get-Command node -ErrorAction Stop).Source
$taskCodex = (Get-Command codex -ErrorAction Stop).Source
if (!(Test-Path -LiteralPath $taskNode) -or !(Test-Path -LiteralPath $taskCodex)) { throw 'Node ou Codex não encontrado.' }
$taskConfigPath = Join-Path $taskRuntime 'config.json'
New-Item -ItemType Directory -Force -Path $taskRuntime | Out-Null
if (Test-Path -LiteralPath $taskConfigPath) { $taskConfig = Get-Content -LiteralPath $taskConfigPath -Raw | ConvertFrom-Json }
else { $taskConfig = [pscustomobject]@{ workerId = [guid]::NewGuid().ToString(); acceptAfter = [DateTime]::UtcNow.ToString('o'); pollMs = 15000; codexExecutable = $taskCodex } }
$taskConfig.codexExecutable = $taskCodex
$taskConfig | ConvertTo-Json | Set-Content -LiteralPath $taskConfigPath -Encoding utf8NoBOM
$taskVbsPath = Join-Path $taskRoot 'start.vbs'
$taskWorkerPath = Join-Path $taskRoot 'worker.mjs'
$taskVbs = 'Set shell = CreateObject("WScript.Shell")' + "`r`n" + 'shell.Run """' + $taskNode + '"" ""' + $taskWorkerPath + '""", 0, False' + "`r`n"
Set-Content -LiteralPath $taskVbsPath -Value $taskVbs -Encoding ascii
$taskStartup = [Environment]::GetFolderPath('Startup')
$taskShell = New-Object -ComObject WScript.Shell
$taskShortcut = $taskShell.CreateShortcut((Join-Path $taskStartup 'Radar Profissional Executor.lnk'))
$taskShortcut.TargetPath = Join-Path $env:WINDIR 'System32\wscript.exe'
$taskShortcut.Arguments = '"' + $taskVbsPath + '"'
$taskShortcut.WorkingDirectory = $taskRoot
$taskShortcut.Description = 'Executor local do Radar Profissional. Não usa API paga.'
$taskShortcut.Save()
Start-Process -FilePath (Join-Path $env:WINDIR 'System32\wscript.exe') -ArgumentList ('"' + $taskVbsPath + '"') -WindowStyle Hidden
Write-Output 'Executor instalado na inicialização deste usuário e iniciado em segundo plano.'
