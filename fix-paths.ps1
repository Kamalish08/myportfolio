# Patch all 4 HTML files: convert /assets/ → relative, /#hash → #hash

# Home page (index 1.html → website/index.html)
$homeFiles = @("website\index.html")
# Work subpages (1 level deeper)
$workFiles = @(
    "website\work\product-decks\index.html",
    "website\work\product-wireframes\index.html",
    "website\work\visual-systems\index.html"
)

# Home page: /assets/ → ./assets/
foreach ($f in $homeFiles) {
    $c = Get-Content $f -Raw
    $c = $c -replace '(href|src)="/assets/', '$1="./assets/'
    $c = $c -replace 'href="/#', 'href="#'
    Set-Content -Path $f -Value $c -NoNewline
    Write-Host "Fixed: $f" -ForegroundColor Green
}

# Work subpages: /assets/ → ../assets/
foreach ($f in $workFiles) {
    $c = Get-Content $f -Raw
    $c = $c -replace '(href|src)="/assets/', '$1="../assets/'
    $c = $c -replace 'href="/#', 'href="#'
    Set-Content -Path $f -Value $c -NoNewline
    Write-Host "Fixed: $f" -ForegroundColor Green
}

# Also fix render.js, theme-apply.js, sections.js (they fetch /content/...)
$jsFiles = @("website\assets\js\render.js", "website\assets\js\theme-apply.js", "website\assets\js\sections.js")
foreach ($f in $jsFiles) {
    $c = Get-Content $f -Raw
    # Detect depth from path
    $rel = "./"
    if ($f -like "*\work\*") { $rel = "../" }
    # /content/ → relative
    $c = $c -replace "'/content/", "'$($rel)content/"
    $c = $c -replace '"/content/', '"$($rel)content/'
    Set-Content -Path $f -Value $c -NoNewline
    Write-Host "Fixed: $f" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Done. Sanity check ===" -ForegroundColor Cyan
Select-String -Path "website\index.html" -Pattern '(href|src)="/(assets|content)' | Select-Object -First 5
