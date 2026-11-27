# MichaelTech Language Academy — Foundation

Eigenständige React/TypeScript/Vite Website. Node.js 22 empfohlen.

## Lokal starten
1. ZIP entpacken und Ordner in VS Code öffnen.
2. `npm install`
3. `npm run dev` und die angezeigte lokale URL öffnen.
4. `npm run build` prüft TypeScript und erzeugt `dist/`.
5. `npm run preview` zeigt den Produktionsbuild lokal.

## GitHub Pages
Neues leeres Repository `michaeltech-language-academy` erstellen. Im Projektordner:

```bash
git init
git add .
git commit -m "Foundation v1.0"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/michaeltech-language-academy.git
git push -u origin main
```

In GitHub unter Settings > Pages > Build and deployment > Source: GitHub Actions wählen. Unter Actions den Workflow bei Bedarf erneut starten. Die veröffentlichte URL steht unter Settings > Pages. Keine Zugangsschlüssel erforderlich.

## Inhalte bearbeiten
- `src/content.ts`: UI-Übersetzungen und sechs Beispiellektionen.
- `src/main.tsx`: Navigation, Übungen, Dashboard, Browser-Sprachausgabe.
- `src/style.css`: responsive Gestaltung.

## Grenzen
Nur UI ist dreisprachig; Lerninhalte bleiben in der Zielsprache mit teilweise zweisprachigen Erklärungen. Keine Anmeldung, Serverdatenbank, KI oder zertifizierte Einstufung. Fortschritt wird lokal im Browser gespeichert; keine Synchronisierung. Sprachausgabe hängt vom Browser ab. Navigation erfolgt innerhalb der Seite ohne eigene URLs. Vor öffentlichem Einsatz Inhalte, Datenschutz, Barrierefreiheit und Browser-Kompatibilität prüfen.
