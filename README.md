# Min promenad

Min promenad är en webbapplikation för att visa en promenadrutt på karta och
spara platser längs vägen, med text, bild och positionsdata.

Projektet består av två delar:

- `min-promenad/` – frontend byggd med React och TypeScript.
- `min-promenad-be/` – backend byggd med Express. Den levererar både API:t och
  den byggda frontend-applikationen från mappen `public/`.

## Förutsättningar

Installera en aktuell LTS-version av [Node.js](https://nodejs.org/). Kör sedan
följande en gång för att installera beroenden:

```bash
cd min-promenad
npm install

cd ../min-promenad-be
npm install
```

## Bygg frontend och starta applikationen

Bygg frontend från projektets rot:

```bash
cd min-promenad
npm run build
```

Kommandot skapar mappen `min-promenad/build/`. Kopiera sedan **innehållet** i
den mappen till backendens `public`-mapp:

```bash
cp -R build/. ../min-promenad-be/public/
```

Starta därefter backend från dess katalog:

```bash
cd ../min-promenad-be
npm start
```

Applikationen finns då på [http://localhost:8080](http://localhost:8080).

> Bygg och kopiera frontend på nytt efter varje ändring som ska synas via
> backend. Kommandot `npm run build-client` i `min-promenad-be/` bygger bara
> frontend; kopieringen till `public/` görs med kommandot ovan.

## Frontend under utveckling

För att köra Reacts utvecklingsserver, utan backendens statiska filer:

```bash
cd min-promenad
npm start
```

Den öppnas normalt på [http://localhost:3000](http://localhost:3000).

## API och filer

Backend körs på port `8080` och exponerar bland annat:

- `GET /path/hoglandsleden` – promenadrutt.
- `GET /checkpoint` – sparade checkpoints.
- `POST /checkpoint/add` – lägger till en checkpoint med eventuell bild.
- `/files` – uppladdade bildfiler.
