#!/usr/bin/env bash
# يعيد توليد src/pages.css: أصناف Tailwind المستخدمة في الصفحات والمكوّنات وغير الموجودة
# في src/index.css المجمّد. شغّله بعد إضافة أصناف جديدة في أي صفحة/مكوّن.
# يستخدم Tailwind v4.1.3 (نفس إصدار index.css) في مجلد مؤقت — لا يضيف اعتماديات للمشروع.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"
npm init -y >/dev/null
npm i --silent @tailwindcss/cli@4.1.3 tailwindcss@4.1.3
cat > scan.in.css <<CSS
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@source "$ROOT/src/pages/*.tsx";
@source "$ROOT/src/components/*.tsx";
@source "$ROOT/src/components/figma/*.tsx";
@source "$ROOT/src/Layout.tsx";
CSS
npx @tailwindcss/cli -i scan.in.css -o scan.css
MISSING=$(python3 -I - "$ROOT/src/index.css" scan.css <<'PY'
import re,sys
idx=open(sys.argv[1],encoding='utf-8').read(); full=open(sys.argv[2],encoding='utf-8').read()
sel=sorted(set(re.findall(r'^\s*\.((?:\\.|[^\s{,:])+)',full,re.M)))
print(' '.join(re.sub(r'\\(.)',r'\1',s) for s in sel if '.'+s not in idx))
PY
)
printf '@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities) source(none);\n@source inline("%s");\n' "$MISSING" > supp.in.css
npx @tailwindcss/cli -i supp.in.css -o supp.css
HEADER=$(sed -n '1,/\*\//p' "$ROOT/src/pages.css")
{ echo "$HEADER"; cat supp.css; } > "$ROOT/src/pages.css"
echo "pages.css: $(echo "$MISSING" | wc -w | tr -d ' ') classes"
