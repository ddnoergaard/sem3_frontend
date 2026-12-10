# ZpotOn: Parkering Zealand (frontend)

Frontend til et parkeringssystem ved Zealand. Siden viser live, hvor der er ledige pladser på de fire parkeringszoner (A, B, C og D), anbefaler den zone med flest ledige pladser og har en statistikside over registrerede biler.

Projektet er lavet i forbindelse med 3. semester på Datamatikeruddannelsen på Zealand. Frontenden henter alle data fra et separat backend API.

## Funktioner

### Forside (`index.html`)

- **P-plads overview:** En skitse af området omkring Zealand, hvor hver zone (Spot A til D) er farvet efter, hvor mange pladser der er ledige:
  - Grøn: mere end 95 % ledige pladser
  - Gul: 50 % til 95 % ledige pladser
  - Rød: under 50 % ledige pladser
- **Anbefalet parkeringsplads:** Viser den zone, der har den højeste andel af ledige pladser.
- **Table overview:** Tabel med zone, procent ledige, antal ledige pladser og samlet antal pladser.

### Statistik (`stats.html`)

- Overblik over antal registrerede biler, mest populære mærke, mest populære model og antal aktive parkeringer (biler uden afgangstid).
- Tabel med alle bilregistreringer, hvor tider vises i dansk format og tidszone (Europe/Copenhagen). Biler, der endnu ikke er kørt væk, vises som "Aktiv".
- Søgefiltre på nummerplade, mærke og model.

Begge sider henter nye data fra API'et hvert sekund, så visningen opdateres uden at man skal genindlæse siden.

## Teknologier

- [Vue 3](https://vuejs.org/) (global build via CDN, ingen build-step)
- [Axios](https://axios-http.com/) til HTTP-kald
- HTML, CSS og JavaScript (ES modules)

## Projektstruktur

```
.
├── index.html          Forside med parkeringsoverblik
├── main.js             Vue-app til forsiden
├── stats.html          Statistikside
├── stats.js            Vue-app til statistiksiden
├── Components/
│   └── NavBar.js       Navigationsbjælke, delt mellem siderne
├── style.css           Fælles styling
├── NavBar.css          Styling til navigationsbjælken
├── logo.png            ZpotOn logo
└── .github/
    └── auto-assign.yml Automatisk tildeling af reviewer på pull requests
```

## Live version og deployment

Frontenden er live på **https://zpoton.danieldn.dk/**.

Siden hostes på [Vercel](https://vercel.com/) og deployes via en CI/CD pipeline, så ændringer, der merges ind i `main`, automatisk bliver udgivet.

## Kom i gang

Der er ingen afhængigheder at installere, da Vue og Axios hentes fra CDN. Det kræver derfor internetforbindelse at køre projektet.

Fordi projektet bruger ES modules, skal filerne serveres over HTTP. Det virker typisk ikke at åbne `index.html` direkte fra filsystemet.

1. Clone repoet:
   ```bash
   git clone https://github.com/ddnoergaard/sem3_frontend.git
   cd sem3_frontend
   ```
2. Start en lokal webserver i mappen, fx med en af disse:
   ```bash
   npx serve .
   ```
   eller brug udvidelsen **Live Server** i VS Code.
3. Åbn den adresse, som serveren viser, i browseren.

## API

Frontenden kalder et backend API, som er hostet på Azure. Base-URL'erne står øverst i `main.js` og `stats.js`.

| Endpoint | Bruges af | Felter |
| --- | --- | --- |
| `GET /api/ParkingSpot` | Forsiden (`main.js`) | `id`, `zone`, `availableSpots`, `capacity` |
| `GET /api/Car` | Statistik (`stats.js`) | `id`, `licensePlate`, `timeArrived`, `timeDeparted`, `make`, `model` |

Hvis backend'en får en anden adresse, skal `baseURL` rettes i begge filer.

## Samarbejde

Pull requests får automatisk tildelt en reviewer fra teamet via `.github/auto-assign.yml`.
