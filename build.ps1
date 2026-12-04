# Development only. The distributed build works without this step.
param([string]$Esbuild = 'esbuild')
$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
    & $Esbuild app.js --bundle --format=iife --target=es2019 --charset=utf8 --minify --legal-comments=inline --alias:three=./vendor/three.module.min.js --outfile=popup.bundle.js
    if ($LASTEXITCODE -ne 0) { throw "esbuild failed: $LASTEXITCODE" }
} finally {
    Pop-Location
}
