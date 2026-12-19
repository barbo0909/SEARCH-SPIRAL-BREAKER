# Bu yardımcı yalnızca geliştirme sunucusunu başlatır; genel sistem ayarlarını değiştirmez.
$ErrorActionPreference = 'Stop'
$projectDirectory = $PSScriptRoot
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
$nodeExecutable = if ($nodeCommand) { $nodeCommand.Source } else { $null }

if (-not $nodeExecutable) {
    $codexRuntimeRoot = Join-Path $env:LOCALAPPDATA 'OpenAI\Codex\runtimes\cua_node'
    if (Test-Path -LiteralPath $codexRuntimeRoot) {
        $nodeExecutable = Get-ChildItem -LiteralPath $codexRuntimeRoot -Directory |
            ForEach-Object { Join-Path $_.FullName 'bin\node.exe' } |
            Where-Object { Test-Path -LiteralPath $_ } |
            Select-Object -First 1
    }
}

if (-not $nodeExecutable) {
    throw 'Node.js bulunamadı. Node.js 22.12 veya üstünü kurup npm ci komutunu çalıştırın.'
}
$viteEntry = Join-Path $projectDirectory 'node_modules\vite\bin\vite.js'
if (-not (Test-Path -LiteralPath $viteEntry)) {
    throw 'Bağımlılıklar bulunamadı. Proje klasöründe npm ci komutunu çalıştırın.'
}
Set-Location -LiteralPath $projectDirectory
Write-Host 'Search Spiral Breaker: http://127.0.0.1:5173'
Write-Host 'Sunucuyu kapatmak için Ctrl+C.'
& $nodeExecutable $viteEntry --host 127.0.0.1
