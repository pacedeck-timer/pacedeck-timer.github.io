# Makes the home-screen icons from pacedeck-desktop/app-icon.png (1024px, transparent corners).
# iPhone (apple-touch-icon) and Android "maskable" icons need an opaque, full-bleed square,
# so those get the icon's dark background filled in behind it.
param([string]$Root = (Split-Path $PSScriptRoot -Parent))
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Join-Path $Root "pacedeck-desktop\app-icon.png"))
$bg = [System.Drawing.Color]::FromArgb(255, 21, 32, 44)
$out = Join-Path $Root "web-src\icons"
New-Item -ItemType Directory -Force $out | Out-Null

function Save-Icon([int]$size, [string]$name, [bool]$opaque, [double]$scale) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
  if ($opaque) { $g.Clear($bg) } else { $g.Clear([System.Drawing.Color]::Transparent) }
  $d = [int]($size * $scale); $o = [int](($size - $d) / 2)
  $g.DrawImage($src, $o, $o, $d, $d)
  $bmp.Save((Join-Path $out $name), [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}
Save-Icon 192 "icon-192.png" $false 1.0
Save-Icon 512 "icon-512.png" $false 1.0
Save-Icon 180 "apple-touch-icon.png" $true 1.08
Save-Icon 512 "icon-maskable-512.png" $true 0.9
$src.Dispose()
