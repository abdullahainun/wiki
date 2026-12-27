#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$ROOT_DIR/_site"

rm -rf "$OUT_DIR"
mkdir -p "$OUT_DIR"

# Salin halaman portal utama, EPUB reader, katalog JSON, & CNAME
cp "$ROOT_DIR/index.html" "$OUT_DIR/index.html"
if [[ -f "$ROOT_DIR/CNAME" ]]; then
  cp "$ROOT_DIR/CNAME" "$OUT_DIR/CNAME"
fi
if [[ -f "$ROOT_DIR/reader.html" ]]; then
  cp "$ROOT_DIR/reader.html" "$OUT_DIR/reader.html"
fi
if [[ -f "$ROOT_DIR/catalog.json" ]]; then
  cp "$ROOT_DIR/catalog.json" "$OUT_DIR/catalog.json"
fi

# Salin koleksi PDF & EPUB lokal jika ada
if [[ -d "$ROOT_DIR/pdfs" ]]; then
  cp -r "$ROOT_DIR/pdfs" "$OUT_DIR/pdfs"
fi
if [[ -d "$ROOT_DIR/epubs" ]]; then
  cp -r "$ROOT_DIR/epubs" "$OUT_DIR/epubs"
fi

# Build setiap mdBook di dalam folder books/
for book_dir in "$ROOT_DIR"/books/*/; do
  if [[ -f "${book_dir}book.toml" ]]; then
    book_name="$(basename "$book_dir")"
    echo "==> Building book: $book_name"
    mdbook build "$book_dir" -d "$OUT_DIR/$book_name"
  fi
done

echo "==> Selesai! Seluruh output tersimpan di: $OUT_DIR"
