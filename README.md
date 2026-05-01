# Excel Analytics Platform — Colorful Frontend (Vite + React)

Frontend-only implementation with a vibrant UI, Excel parsing, and 2D/3D charts.

## Features
- Colorful Tailwind UI with gradients & glassmorphism
- Drag & drop Excel upload (frontend parsing with SheetJS)
- Axis picker and 2D charts (Chart.js via react-chartjs-2)
- Optional 3D bar chart preview (Three.js + @react-three/fiber)
- Fake auth (demo token) just to unlock routes
- Upload history stored client-side (Redux)

## Quickstart
```bash
# 1) Extract
# 2) Install deps
npm i

# 3) Run
npm run dev
```
App opens on http://localhost:5173

> If PowerShell blocks npm scripts: open PowerShell as admin and run:
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

## Notes
- No backend required. Ready to connect APIs later.
- Tested on Node 18+. If you use older Node, upgrade.
