#!/usr/bin/env bash
# Installs every registry item into an empty Next.js project, then type-checks
# and builds it. Usage: scripts/check-registry-install.sh <built registry dir>
set -euo pipefail

registry_dir=$(realpath "$1")
repo=$(pwd)
port=8765
consumer=$(mktemp -d)
trap 'kill "$server" 2>/dev/null || true; rm -rf "$consumer"' EXIT

"$repo/node_modules/.bin/http-server" "$registry_dir" -a 127.0.0.1 -p "$port" --silent &
server=$!
"$repo/node_modules/.bin/wait-on" "http://127.0.0.1:$port/registry.json"

version() {
  node -p "const p=require('$repo/package.json');({...p.devDependencies,...p.dependencies})['$1']"
}

cat >"$consumer/package.json" <<EOF
{
  "name": "registry-consumer",
  "private": true,
  "dependencies": {
    "next": "$(version next)",
    "react": "$(version react)",
    "react-dom": "$(version react-dom)"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "$(version @tailwindcss/postcss)",
    "@types/node": "$(version @types/node)",
    "@types/react": "$(version @types/react)",
    "@types/react-dom": "$(version @types/react-dom)",
    "tailwindcss": "$(version tailwindcss)",
    "typescript": "$(version typescript)"
  }
}
EOF

cp "$repo/tsconfig.json" "$repo/postcss.config.mjs" "$consumer/"
node -e "
const c = require('$repo/components.json')
c.registries = { '@next-base': 'http://127.0.0.1:$port/{name}.json' }
require('fs').writeFileSync('$consumer/components.json', JSON.stringify(c, null, 2))
"

mkdir -p "$consumer/app"
printf "@import 'tailwindcss';\n@import './foundations.css';\n" >"$consumer/app/globals.css"
cat >"$consumer/app/layout.tsx" <<'EOF'
import './globals.css'
import { fontVariables } from '@/lib/fonts'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-color-theme="blue" className={fontVariables}>
      <body>{children}</body>
    </html>
  )
}
EOF
cat >"$consumer/app/page.tsx" <<'EOF'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/format'

export default function Page() {
  return <Button>{formatDate('2026-01-01')}</Button>
}
EOF

cd "$consumer"
yarn install --silent
read -ra items <<<"$(node -p "require('$registry_dir/registry.json').items.map((i) => '@next-base/' + i.name).join(' ')")"
"$repo/node_modules/.bin/shadcn" add "${items[@]}" --yes
yarn next build
yarn tsc --noEmit
echo "Every registry item installs, type-checks and builds."
