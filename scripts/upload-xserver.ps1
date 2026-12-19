# www/ をエックスサーバー public_html/senrinomiti/ へ同期（PHP ゲート類は上書きしない）
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Www = Join-Path $Root 'www'
$Key = 'C:\Users\User\.grok\agent-host-daemon\cursor_agent_stores\u317137523\files\xserver\ninsougaku_xserver_rsa2048'
$Remote = 'xs519923@xs519923.xsrv.jp'
$RemoteDir = 'xs519923.xsrv.jp/public_html/senrinomiti'

if (-not (Test-Path $Www)) {
  Write-Error "www/ がありません。先に npm run build:web を実行してください。"
}
if (-not (Test-Path $Key)) {
  Write-Error "SSH 鍵が見つかりません: $Key"
}

$ssh = @(
  '-i', $Key,
  '-p', '10022',
  '-o', 'BatchMode=yes',
  '-o', 'StrictHostKeyChecking=accept-new',
  $Remote,
  "mkdir -p $RemoteDir && cd $RemoteDir && tar -xf -"
)

Write-Host "Uploading www/ -> $Remote:$RemoteDir ..."
Push-Location $Root
try {
  & tar -cf - -C www . | & ssh @ssh
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
  Pop-Location
}
Write-Host "Xserver upload finished. https://xs519923.xsrv.jp/senrinomiti/"