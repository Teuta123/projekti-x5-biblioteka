# 4. Plani i publikimit

## 4.1 Si u publikua ky version

Aplikacioni është frontend statik (HTML, CSS, JS), prandaj u publikua falas me **GitHub Pages**:

1. Krijova repository publik `projekti-x5-biblioteka` dhe e ngarkova kodin me commit-e të rregullta.
2. Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, dosja `/ (root)` → Save.
3. Pas 1–2 minutash aplikacioni u hap në `https://<emri-perdoruesit>.github.io/projekti-x5-biblioteka/`.

## 4.2 Mjediset

| Mjedisi | Ku | Të dhënat | Qëllimi |
|---|---|---|---|
| Zhvillimi (development) | Kompjuteri im: VS Code + Live Server / `localhost` | librat fiktivë, të ndryshuar lirshëm | programimi dhe provat |
| Testimi (staging) | dega `test` ose një repository kopje në GitHub Pages | të dhëna testuese fiktive | testimi si në prodhim, para se të bashkohet te `main` |
| Prodhimi (production) | dega `main` në GitHub Pages (më vonë: serveri i shkollës) | të dhënat e bibliotekistes | përdorimi i përditshëm |

## 4.3 Hapat e publikimit në server (versioni me MySQL)

Kur të lidhet me bazën, GitHub Pages nuk mjafton më, sepse shërben vetëm skedarë statikë dhe nuk mund të ekzekutojë backend dhe MySQL. Atëherë publikimi do të bëhej kështu:

| Nr. | Hapi | Për bibliotekën |
|---|---|---|
| 1 | Përgatitja e serverit | Ubuntu Server LTS, përditësimet, përdorues pa root, SSH me çelësa, firewall (22, 80, 443) |
| 2 | Konfigurimi i mjedisit | Nginx, Node.js (ose PHP), MySQL, domain-i, certifikata TLS, skedari `.env` |
| 3 | Transferimi | `git clone` i versionit të miratuar nga GitHub |
| 4 | Vartësitë | `npm ci` (versionet e sakta) |
| 5 | Baza | backup, pastaj `schema.sql` dhe të dhënat; përdoruesi `lib_app` me të drejta vetëm te `biblioteka` |
| 6 | Build | kompresimi i CSS dhe JS (nëse duhet) |
| 7 | Startimi | si shërbim (PM2/systemd) që rinis vetë |
| 8 | Testimi | smoke testi (4.6) |
| 9 | Monitorimi | log-et dhe kontrolli i `/api/health` |
| 10 | Go Live | njoftohet bibliotekistja |

## 4.4 Komponentët dhe parametrat (për 1 bibliotekë, deri 300 përdorues)

| Lloji | Komponenti | Vlera e propozuar |
|---|---|---|
| Harduer | CPU / RAM / disku | 1–2 vCPU, 2 GB RAM, 25 GB SSD |
| Softuer | Sistemi operativ | Ubuntu Server 24.04 LTS |
| Softuer | Server web | Nginx (porta 80 → 443) |
| Softuer | Runtime | Node.js LTS, porta 3000 vetëm lokalisht |
| Softuer | Baza | MySQL 8, porta 3306 vetëm lokalisht |
| Rrjeti | IP / domain | IP publike statike, p.sh. `biblioteka.shkolla-ks.net` (shembull) |
| Siguria | TLS | Let's Encrypt me rinovim automatik |
| Të dhënat | Backup | çdo natë, 7 kopjet e fundit |

## 4.5 Siguria

| Niveli | Masa në projekt |
|---|---|
| Serveri | përditësime të rregullta; pa hyrje me root |
| Rrjeti | hapen vetëm 22, 80, 443; 3306 dhe 3000 mbyllur |
| Komunikimi | HTTPS (GitHub Pages e jep vetë; në server Let's Encrypt) |
| Aplikacioni | validimi i të dhënave; `textContent` në vend të `innerHTML` (pa XSS) |
| Të dhënat | të dhëna fiktive në testim; backup |
| Konfigurimet | asnjë fjalëkalim në GitHub; `.env` te `.gitignore` |

**Licencat:** projekti ka licencën MIT; nuk përdor librari ose foto të huaja (shih `1_Bazat.md`, 1.6).

## 4.6 Smoke testi pas publikimit në GitHub Pages

| Nr. | Kontrolli | Rezultati |
|---|---|---|
| 1 | Faqja hapet me HTTPS | ✅ |
| 2 | Console (F12) pa gabime | ✅ |
| 3 | Shfaqen 5 librat fillestarë dhe statistikat | ✅ |
| 4 | Shtimi i një libri testues punon | ✅ |
| 5 | Kërkimi dhe filtri punojnë | ✅ |
| 6 | Pas rifreskimit libri testues mbetet; pastaj fshihet | ✅ |
| 7 | Hapet mirë në telefon | ✅ |

## 4.7 Rollback-u

Nëse versioni i ri prish diçka:
1. Në GitHub gjej commit-in e fundit që punonte (historiku i commit-eve).
2. `git revert <commit-i i gabuar>` dhe `git push` – GitHub Pages publikon vetë versionin e kthyer pas 1–2 minutash.
3. Ritesto me smoke testin.

Në server: mbahet versioni i mëparshëm dhe backup-i i bazës; nëse smoke testi dështon, rikthehen të dyja.
