# Merge `akuundang-web` ke `main`

## Masalah

Branch `akuundang-web` dan `main` tidak memiliki common ancestor. Karena itu GitHub tidak bisa membuat Pull Request normal dengan pesan:

```text
The akuundang-web branch has no history in common with main
```

## Cara merge yang disarankan

Jalankan dari lokal agar riwayat dapat direkonsiliasi dengan aman.

```bash
git fetch origin

git checkout main
git pull origin main

git checkout -b merge/akuundang-web

git merge origin/akuundang-web --allow-unrelated-histories
```

Jika muncul conflict, prioritaskan:

- Source aplikasi dari `akuundang-web`.
- Workflow CI/CD dari `akuundang-web`.
- Dokumentasi operasional yang masih relevan dari `main`.

Setelah conflict selesai:

```bash
git status
git add .
git commit
npm ci
npm run lint
npm run typecheck
npm run test
npm run build

git push origin merge/akuundang-web
```

Lalu buat Pull Request:

```text
base: main
compare: merge/akuundang-web
```

## Alternatif cepat tetapi tidak disarankan

Force update `main` ke `akuundang-web` dapat dilakukan, tetapi akan menulis ulang riwayat `main`. Hindari kecuali repository memang masih eksperimental dan kamu sadar konsekuensinya.

```bash
git checkout akuundang-web
git push origin akuundang-web:main --force-with-lease
```

## Validasi wajib sebelum merge

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
```
