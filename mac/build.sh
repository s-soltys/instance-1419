#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
app="Instance 1419.app/Contents"
mkdir -p "$app/MacOS" "$app/Resources" artifacts/Seal.iconset
swiftc mac/main.swift -o "$app/MacOS/Afterlight"
cp dist/index.html NOTICE.txt assets/MANIFEST.json "$app/Resources"
for size in 16 32 128 256 512; do
  for scale in 1 2; do
    suffix=""
    if [ "$scale" = 2 ]; then suffix="@2x"; fi
    sips -s format png -Z "$((size*scale))" mac/seal.svg --out "artifacts/Seal.iconset/icon_${size}x${size}${suffix}.png" >/dev/null
  done
done
iconutil -c icns artifacts/Seal.iconset -o "$app/Resources/Seal.icns"
cat > "$app/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Instance 1419</string>
<key>CFBundleExecutable</key><string>Afterlight</string>
<key>CFBundleIdentifier</key><string>local.survey.instance1419.afterlight</string>
<key>CFBundleIconFile</key><string>Seal</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundleShortVersionString</key><string>1.0</string>
<key>NSHighResolutionCapable</key><true/>
</dict></plist>
PLIST
codesign --force --sign - "Instance 1419.app"
codesign --verify --deep --strict "Instance 1419.app"
"$app/MacOS/Afterlight" --smoke
