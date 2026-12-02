# ============================================================
#  R 语言期末冲刺 · 局域网静态服务器（无需安装任何软件）
#  用法：双击「启动局域网访问.cmd」，或在本目录运行：
#        powershell -ExecutionPolicy Bypass -File start-server.ps1
#  手机/平板与电脑连同一个 Wi-Fi，用浏览器打开窗口里显示的地址即可。
#  关掉这个窗口 = 停止服务。
# ============================================================
param(
  [int]$Port = 8080,
  [string]$Root = ""
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($Root)) {
  $Root = Join-Path $PSScriptRoot ".."
}
$Root = [System.IO.Path]::GetFullPath($Root)
if (-not (Test-Path $Root)) {
  Write-Host "找不到网站目录：$Root" -ForegroundColor Red
  Read-Host "按回车退出"
  exit 1
}

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".htm"  = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".txt"  = "text/plain; charset=utf-8"
}

# 找本机局域网 IP
$ips = @()
try {
  $ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" } |
    Select-Object -ExpandProperty IPAddress
} catch {
  $ips = (ipconfig | Select-String "IPv4" | ForEach-Object { ($_ -split ":")[1].Trim() })
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $Port)
try {
  $listener.Start()
} catch {
  Write-Host "端口 $Port 被占用，换一个端口试试：start-server.ps1 -Port 8081" -ForegroundColor Red
  Read-Host "按回车退出"
  exit 1
}

Write-Host ""
Write-Host "  R 语言期末冲刺 · 本地服务器已启动" -ForegroundColor Cyan
Write-Host "  网站目录：$Root"
Write-Host "  电脑访问：http://127.0.0.1:$Port/"
foreach ($ip in $ips) {
  Write-Host "  手机/平板访问：http://$ip`:$Port/" -ForegroundColor Yellow
}
Write-Host ""
Write-Host "  提示：手机和电脑要连同一个 Wi-Fi；第一次运行如果弹出防火墙提示，请选择「允许访问」。" -ForegroundColor DarkGray
Write-Host "  关闭本窗口即停止服务。" -ForegroundColor DarkGray
Write-Host ""

while ($true) {
  $client = $listener.AcceptTcpClient()
  try {
    $client.ReceiveTimeout = 5000
    $stream = $client.GetStream()
    $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII)
    $requestLine = $reader.ReadLine()
    if ([string]::IsNullOrWhiteSpace($requestLine)) { $client.Close(); continue }
    # 读完请求头
    while ($true) {
      $h = $reader.ReadLine()
      if ([string]::IsNullOrEmpty($h)) { break }
    }

    $parts = $requestLine -split " "
    $method = $parts[0]
    $urlPath = if ($parts.Length -gt 1) { $parts[1] } else { "/" }
    $urlPath = $urlPath.Split("?")[0]
    $urlPath = [System.Uri]::UnescapeDataString($urlPath)
    if ($urlPath -eq "/") { $urlPath = "/index.html" }
    $urlPath = $urlPath.TrimStart("/")
    $urlPath = $urlPath -replace "/", "\"

    $full = [System.IO.Path]::GetFullPath((Join-Path $Root $urlPath))
    $rootPrefix = $Root.TrimEnd("\") + "\"
    $okPath = $full.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)

    $status = "200 OK"
    $contentType = "application/octet-stream"
    $bytes = $null

    if (-not $okPath) {
      $status = "403 Forbidden"
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
      $contentType = "text/plain; charset=utf-8"
    } elseif (Test-Path -LiteralPath $full -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($full).ToLower()
      if ($mime.ContainsKey($ext)) { $contentType = $mime[$ext] }
      $bytes = [System.IO.File]::ReadAllBytes($full)
    } else {
      $status = "404 Not Found"
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $contentType = "text/plain; charset=utf-8"
    }

    if ($method -eq "HEAD") { $bytes = New-Object byte[] 0 }
    $header = "HTTP/1.1 $status`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($bytes.Length -gt 0) { $stream.Write($bytes, 0, $bytes.Length) }
    $stream.Flush()
  } catch {
    # 单个请求失败不影响继续服务
  } finally {
    try { $client.Close() } catch {}
  }
}
