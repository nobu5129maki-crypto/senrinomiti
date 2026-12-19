# www/ をエックスサーバー public_html/senrinomiti/ へ同期（PHP ゲート類は削除しない）
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Www = Join-Path $Root 'www'
$Key = 'C:\Users\User\.grok\agent-host-daemon\cursor_agent_stores\u317137523\files\xserver\ninsougaku_xserver_rsa2048'
$Remote = 'xs519923@xs519923.xsrv.jp'
$RemoteDir = 'xs519923.xsrv.jp/public_html/senrinomiti'
$Archive = Join-Path $env:TEMP 'senrinomiti-www.tar'

if (-not (Test-Path $Www)) {
  Write-Error "www/ がありません。先に npm run build:web を実行してください。"
}
if (-not (Test-Path $Key)) {
  Write-Error "SSH 鍵が見つかりません: $Key"
}

Write-Host "Packing www/ ..."
& tar -cf $Archive -C $Www .
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$scpArgs = @('-i', $Key, '-P', '10022', '-o', 'BatchMode=yes', $Archive, "${Remote}:senrinomiti-www.tar")
Write-Host "Uploading archive ..."
& scp @scpArgs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$sshCmd = "cd $RemoteDir && tar -xf ~/senrinomiti-www.tar && rm -f ~/senrinomiti-www.tar"
$sshArgs = @('-i', $Key, '-p', '10022', '-o', 'BatchMode=yes', $Remote, $sshCmd)
Write-Host "Extracting on server ..."
& ssh @sshArgs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Remove-Item -Force $Archive -ErrorAction SilentlyContinue
Write-Host "Xserver upload finished. https://xs519923.xsrv.jp/senrinomiti/"