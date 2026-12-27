#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/_site"

rm -rf "$OUT_DIR"
mkdir -p "$OUT_DIR"

# Salin halaman portal utama
cp "$ROOT_DIR/index.html" "$OUT_DIR/index.html"

# Build setiap mdBook di dalam folder books/
for book_dir in "$ROOT_DIR"/books/*/; do
  if [[ -f "${book_dir}book.toml" ]]; then
    book_name="$(basename "$book_dir")"
    echo "==> Building book: $book_name"
    mdbook build "$book_dir" -d "$OUT_DIR/$book_name"
  fi
done

echo "==> Selesai! Seluruh output tersimpan di: $OUT_DIR"
