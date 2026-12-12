# 1. Bazat e zhvillimit të aplikacioneve

**Projekti:** Biblioteka e Shkollës · **Autori:** nxënës-shembull, X-5 · **Data:** dhjetor 2026

## 1.1 Përshkrimi i aplikacionit (RM1)

**Problemi.** Bibliotekistja i shkruan librat në një fletore. Është vështirë të gjejë sa kopje ka nga një libër, në cilën kategori është dhe cili është libri më i vjetër. Fletorja mund të humbasë dhe kërkimi zgjat.

**Zgjidhja.** Një aplikacion web ku bibliotekistja i regjistron, i ndryshon, i fshin dhe i kërkon librat, dhe sheh statistikat e bibliotekës.

**Përdoruesit.**
| Roli | Çka bën |
|---|---|
| Bibliotekistja | shton, ndryshon, fshin dhe kërkon libra |
| Nxënësi (në versionin e ardhshëm) | kërkon libra dhe sheh a ka kopje |
| Drejtoria | sheh statistikat |

**Lloji i aplikacionit: web.** E zgjodha sepse hapet në çdo kompjuter dhe telefon pa instalim, mjafton shfletuesi dhe lidhja. Përditësimi bëhet vetëm në një vend (në server / GitHub Pages).

**Arkitektura në tri shtresa.**

```
 ┌──────────────────────┐     ┌──────────────────────┐     ┌──────────────────────┐
 │  FRONTEND            │     │  BACKEND (API)       │     │  BAZA E TË DHËNAVE   │
 │  HTML, CSS, JS       │ ──► │  Node.js ose PHP     │ ──► │  MySQL               │
 │  në shfletues        │ ◄── │  (versioni i ardhshëm)│ ◄── │  database/schema.sql │
 └──────────────────────┘     └──────────────────────┘     └──────────────────────┘
```

Në këtë version është i gatshëm **frontend-i**. Të dhënat ruhen në **localStorage** të shfletuesit, në vend të backend-it dhe bazës. Baza MySQL është **e dizajnuar dhe e testuar** (`database/`), por ende nuk është e lidhur me aplikacionin – kjo është detyra e RM3 të Programimit.

## 1.2 Cikli i jetës (SDLC) në këtë projekt (RM1)

| Faza | Çka bëra |
|---|---|
| Analiza e kërkesave | Shkrova kërkesat funksionale dhe jofunksionale dhe user stories (`2_Dizajni.md`). |
| Planifikimi | Bëra planin e 10 ditëve dhe zgjodha teknologjitë. |
| Dizajnimi | Bëra skicën e ekranit, entitetet, ERD-në, normalizimin dhe `schema.sql`. |
| Programimi | Programova aplikacionin me HTML, CSS dhe JavaScript. |
| Testimi | Shkrova planin e testimit dhe 18 test cases (`3_Testimi.md`). |
| Publikimi | E ngarkova në GitHub dhe e publikova me GitHub Pages. |
| Mirëmbajtja | Plani: lidhja me MySQL, huazimet, kyçja e bibliotekistes. |

## 1.3 Algoritmi: statistikat e bibliotekës (RM2)

Funksioni `shfaqStatistikat()` llogarit numrin e kopjeve, mesataren e kopjeve për titull dhe librin më të vjetër. Ka **një cikël** (kalon nëpër të gjithë librat) dhe **kushte** (a është ky libër më i vjetër; a ka libra fare).

**Diagrami i rrjedhës (flowchart):**

![Flowchart](flowchart.png)

**Pseudokodi:**

```
FILLIMI
  LEXO librat
  kopjeGjithsej ← 0
  meVjetri ← asnjë
  PËR i NGA 0 DERI numri i librave − 1
      kopjeGjithsej ← kopjeGjithsej + librat[i].kopje
      NËSE librat[i] ka vit DHE (meVjetri = asnjë OSE librat[i].viti < meVjetri.viti) ATËHERË
          meVjetri ← librat[i]
      FUND NËSE
  FUND PËR
  NËSE numri i librave > 0 ATËHERË
      mesatarja ← kopjeGjithsej / numri i librave
  PËRNDRYSHE
      mesatarja ← 0
  FUND NËSE
  SHFAQ numri i librave, kopjeGjithsej, mesatarja, viti i meVjetrit
FUNDI
```

**Provë me dorë** (5 librat fillestarë, kopjet 3, 1, 2, 4, 2): kopjeGjithsej = 12, mesatarja = 12 / 5 = 2,4, më i vjetri = 1937 (Lahuta e Malcís). Aplikacioni tregon të njëjtat vlera.

## 1.4 Gjuhët dhe teknologjitë (RM3)

| Gjuha / mjeti | Për çka e përdor | Lloji |
|---|---|---|
| HTML | Struktura e faqes: titulli, formulari, tabela | gjuhë shënjimi (jo programimi) |
| CSS | Pamja: ngjyrat, rreshtimi, pamja në telefon | gjuhë stilizimi |
| JavaScript | Logjika: shtimi, validimi, kërkimi, statistikat, localStorage | gjuhë programimi, **interpretohet** nga shfletuesi |
| SQL | Krijimi i tabelave dhe futja e të dhënave në MySQL | gjuhë për baza të dhënash |
| VS Code, Chrome (F12), Git, GitHub, phpMyAdmin, draw.io, dbdiagram.io | Mjetet e zhvillimit | – |

JavaScript **interpretohet**: shfletuesi e lexon dhe e ekzekuton kodin drejtpërdrejt, pa e kompiluar më parë në një skedar të ekzekutueshëm (si te C++ ose Java).

## 1.5 Të dhënat (RM4)

| Tabela | Çka ruan |
|---|---|
| kategoria | emrat e kategorive (Roman, Poezi, …) |
| libri | titullin, autorin, ISBN-në, vitin, kopjet dhe kategorinë |
| anetari | nxënësit që huazojnë: emri, mbiemri, klasa, email-i |
| huazimi | kush e huazoi cilin libër, kur dhe kur e ktheu |

**E dhënë dhe informacion.** „3“, „1“, „2“, „4“, „2“ (kopjet e secilit libër) janë **të dhëna**. „Biblioteka ka 12 kopje, mesatarisht 2,4 për titull“ është **informacion**, sepse të dhënat janë përpunuar dhe kanë kuptim për bibliotekisten.

## 1.6 Aspektet ligjore dhe administrative (RM5)

**Licenca e projektit: MIT** (skedari `LICENSE`). E zgjodha sepse kushdo mund ta përdorë dhe ta ndryshojë kodin për mësim, me kusht që të ruajë emrin e autorit dhe licencën.

**Materialet e huaja:**
| Materiali | Burimi | Licenca |
|---|---|---|
| Emoji 📚 në titull | Unicode, fonti i sistemit | pjesë e sistemit operativ |
| Fonti (system-ui, Arial) | fontet e sistemit | të instaluara në kompjuter |
| Nuk përdor ikona, foto ose librari të jashtme | – | – |

**Privatësia.**
- Të gjitha të dhënat janë **fiktive** (libra shembull, nxënës të shpikur, email-e `@shkolla.test`).
- Aplikacioni nuk mbledh të dhëna personale; localStorage mbetet vetëm në shfletuesin e përdoruesit.
- Në GitHub nuk ka fjalëkalime ose çelësa.

## 1.7 Llogaritja e çmimit (RM5)

Sikur ta punoja për një klient (vlera e orës **10 €**):

| Faza | Orë |
|---|---|
| Analiza e kërkesave | 3 |
| Dizajnimi (ERD, SQL, skica) | 5 |
| Programimi | 10 |
| Testimi | 4 |
| Publikimi dhe dokumentimi | 3 |
| **Gjithsej** | **25 orë** |

| Hapi | Llogaritja | Shuma |
|---|---|---|
| Kostoja e punës | 25 orë × 10 € | 250 € |
| Shpenzimet e tjera | domain 15 €/vit + hosting 0 € (GitHub Pages) | 15 € |
| Kostoja | 250 € + 15 € | 265 € |
| Fitimi 20 % | 265 € × 0,20 | 53 € |
| **Çmimi i ofertës** | 265 € + 53 € = 318 € | **≈ 320 €** |

Nëse klienti kërkon edhe huazimet (≈ 8 orë më shumë), çmimi rritet për rreth 8 × 10 € × 1,2 ≈ 96 €.
