# RECON Development Environment Setup

Denna guide beskriver hur man sätter upp en gemensam utvecklingsmiljö för RECON-projektet.

---

## Snabbstart

### 1. VS Code Dev Container (Rekommenderat)

Om du använder VS Code med Remote Containers-extension:

1. Öppna mappen i VS Code
2. Tryck `Ctrl+Shift+P` och välj "Dev Containers: Reopen in Container"
3. VS Code laddar och konfigurerar automatiskt allt

**Fördelar:**
- Identisk miljö för alla utvecklare
- Inga lokala installationskomplikationer
- Allt är redan konfigurerat

### 2. Lokal utveckling med Docker Compose

```bash
# Starta all utvecklingsmiljö
docker-compose -f docker-compose.dev.yml up

# Frontend kommer köras på http://localhost:5173
```

### 3. Lokal utveckling utan Docker

**Krav:**
- Node.js 22.x eller senare
- npm 10.x eller senare

```bash
# Installera beroenden
cd frontend
npm install

# Starta utvecklingsserver
npm run dev
```

---

## Miljövariabler

Kopiera `.env.example` till `.env` (ej versionskontrollerad):

```bash
cp .env.example .env
```

Anpassa värden för din utvecklingsmiljö.

---

## Tillgängliga kommandon

### Frontend

```bash
cd frontend

# Starta utvecklingsserver (hot reload)
npm run dev

# Bygga för produktion
npm run build

# Förhandsgranska produktionsbygget
npm run preview

# Kör linter
npm run lint
```

---

## Vanliga uppgifter

### Installera nya paket

```bash
cd frontend
npm install package-name
```

### Uppdatera beroenden

```bash
cd frontend
npm update
```

### Kör enhetstester (när de läggs till)

```bash
cd frontend
npm test
```

---

## Felsökning

### Port 5173 är redan i bruk

```bash
# Hitta processen som använder porten
lsof -i :5173

# Avsluta processen
kill -9 <PID>
```

### Node-moduler är korrupta

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Hot reload fungerar inte

Kontrollera att din kod-editor sparar filer korrekt. Vite bör automatiskt detektera ändringar.

---

## Kodstil och formattering

Projektet använder:
- **ESLint** för kodkvalitet
- **Prettier** (om konfigurerat) för formattering

Kör linter före commits:

```bash
npm run lint
```

---

## Git-workflow

```bash
# Skapa en feature-branch
git checkout -b feature/my-feature

# Gör ändringar och commit
git add .
git commit -m "Lägg till min feature"

# Push till remote
git push origin feature/my-feature

# Öppna PR på GitHub
```

---

## Läs mer

- [Frontend README](frontend/README.md)
- [Tooling Guide](tools/TOOLING-GUIDE.md)
- [Governance](1-FOUNDATIONS/GOVERNANCE/)

---

**Senast uppdaterad:** 2026-08-12
