#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
PORT=${SMOKE_PORT:-4187}
export PORT TASK_WRITE_TOKEN=""
base="http://127.0.0.1:$PORT/tasks"
out=$(mktemp)
node src/server.js &
pid=$!
trap 'kill "$pid" 2>/dev/null || true; rm -f "$out"' EXIT
for i in {1..40}; do
  if curl -sf "$base" >/dev/null; then break; fi
  sleep 0.1
done
kill -0 "$pid"
check(){
  local expected=$1 method=$2 path=$3 code
  shift 3
  code=$(curl -sS -o "$out" -w '%{http_code}' -X "$method" "$base$path" -H 'Content-Type: application/json' "$@")
  echo "$method /tasks$path -> $code $(cat "$out")"
  [[ $code == "$expected" ]]
}
check 200 GET ''
check 400 POST '' -d '{"title":"Incomplete"}'
check 201 POST '' -d '{"title":"Review","description":"Check layout"}'
check 200 GET /1
check 200 PUT /1 -d '{"title":"Review","description":"Check layout","completed":true}'
check 200 GET '?completed=true&sort=title&page=1&limit=5'
check 204 DELETE /1
check 404 GET /1
