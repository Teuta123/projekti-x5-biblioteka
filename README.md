# 📚 Biblioteka e Shkollës

Aplikacion web për regjistrin e librave të bibliotekës së shkollës: shto, ndrysho, fshij, kërko dhe filtro librat, dhe shih statistikat.
Projekti përfundimtar · Zhvillues i aplikacioneve softuerike · X-5 · 2026/2027 · **shembull**

🔗 **Aplikacioni online:** `https://<emri-perdoruesit>.github.io/projekti-x5-biblioteka/`

![Pamja e aplikacionit](docs/screenshot.png)

## Funksionet
- Shtimi i librit me titull, autor, kategori, ISBN, vit dhe kopje
- Ndryshimi dhe fshirja (me konfirmim)
- Kërkimi sipas titullit ose autorit dhe filtri sipas kategorisë
- Statistikat: tituj, kopje gjithsej, mesatarja e kopjeve, libri më i vjetër
- Validimi me mesazhe të qarta (kopje 0–50, vit 1000 – viti aktual, ISBN me 13 shifra dhe unik)
- Ruajtja në localStorage – të dhënat mbeten pas rifreskimit
- Pamje e përshtatur për telefon

## Teknologjitë
HTML · CSS · JavaScript (pa librari) · localStorage · MySQL (dizajni i bazës, `database/`) · Git dhe GitHub Pages

## Si hapet
- **Online:** lidhja më sipër.
- **Në kompjuter:** shkarko repository-n (Code → Download ZIP), shpaketoje dhe hap `index.html` në shfletues (ose me Live Server në VS Code).
- **Baza e të dhënave (opsionale):** në phpMyAdmin → SQL ekzekuto `database/schema.sql`, pastaj `database/seed.sql`.

## Si e programova (RM1)
1. Analizova kërkesat dhe bëra skicën e ekranit.
2. Shkrova HTML-në (struktura), pastaj CSS-në (pamja, telefoni).
3. Në JavaScript: vargu i librave → shfaqja → shtimi → validimi → ndryshimi dhe fshirja → kërkimi dhe filtri → statistikat → localStorage.
4. Pas çdo hapi testova në shfletues dhe në Console (F12) dhe bëra commit.

Mjetet: VS Code, Chrome DevTools, Git, GitHub, phpMyAdmin, draw.io, dbdiagram.io.

## Struktura
```
index.html  css/style.css  js/app.js
docs/       1_Bazat · 2_Dizajni · 3_Testimi · 4_Publikimi · erd.png · erd.drawio · schema.dbml
database/   schema.sql · seed.sql
```

## Dokumentet
- [1. Bazat e zhvillimit](docs/1_Bazat.md) – përshkrimi, SDLC, algoritmi, licencat, çmimi
- [2. Dizajni](docs/2_Dizajni.md) – kërkesat, user stories, ERD, normalizimi, testi i bazës
- [3. Testimi](docs/3_Testimi.md) – plani, rreziku, 18 test cases, matrica
- [4. Publikimi](docs/4_Publikimi.md) – mjediset, hapat, siguria, smoke testi, rollback-u

## Përdorimi i IA-së
IA-në e përdora vetëm për: shpjegimin e gabimit kur faqja dilte më e gjerë se ekrani në telefon dhe për ide se si të kontrolloj ISBN-në me 13 shifra (`/^\d{13}$/`). Kodin e shkrova dhe e testova vetë dhe mund ta shpjegoj.

## Të dhënat dhe privatësia
Të gjitha të dhënat (librat, nxënësit, email-et `@shkolla.test`) janë **fiktive**. Repository nuk përmban fjalëkalime ose të dhëna personale.

## Autori dhe licenca
Nxënës-shembull, klasa X-5, SHME „Gjin Gazulli“ · Licenca [MIT](LICENSE)
