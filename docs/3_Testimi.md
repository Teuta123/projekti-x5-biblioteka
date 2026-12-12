# 3. Testimi i aplikacionit

## 3.1 Plani i testimit

| Pjesa | Përmbajtja |
|---|---|
| **Qëllimi** | Të vërtetohet që aplikacioni plotëson kërkesat KF1–KF8 dhe KJ1–KJ4 para publikimit. |
| **Fushëveprimi – testohet** | shtimi, shfaqja, ndryshimi, fshirja, kërkimi, filtrimi, statistikat, validimi, ruajtja në localStorage, pamja në telefon. |
| **Fushëveprimi – nuk testohet** | huazimet dhe kyçja (nuk janë programuar ende); lidhja me MySQL (versioni i ardhshëm); performanca me mijëra libra. |
| **Lloji i testimit** | testim manual funksional (kuti e zezë) dhe disa teste jofunksionale (telefoni, XSS). |
| **Mjedisi** | Windows 11, Chrome dhe Firefox (versionet e fundit); telefon Android (Chrome); GitHub Pages dhe VS Code Live Server. |
| **Të dhënat e testit** | 5 librat fiktivë fillestarë + të dhënat në test cases. Para testimit pastrohet localStorage (F12 → Application → Clear). |
| **Rolet dhe orari** | Testuesi: unë. Shkrimi i testeve 15–17.12; ekzekutimi 18.12; ritestimi 19.12. |
| **Kriteret e përfundimit** | Të gjitha test cases me prioritet të lartë kalojnë; asnjë gabim i hapur me ashpërsi të lartë; çdo kërkesë ka së paku një test (matrica). |

## 3.2 A janë kërkesat të testueshme?

Kontrollova çdo kërkesë: a ka rezultat të pritur që mund ta mas? Dy kërkesa të para ishin të paqarta:

| Kërkesa e paqartë (versioni i parë) | Problemi | E rishkruar (e testueshme) |
|---|---|---|
| „Aplikacioni duhet të jetë i shpejtë.“ | „i shpejtë“ nuk matet | **KJ2:** faqja hapet dhe lista shfaqet për **më pak se 2 sekonda**. |
| „Kopjet duhet të jenë numër normal.“ | nuk dihet çka është „normal“ | Kopjet janë **numër i plotë nga 0 deri në 50**; vlerat jashtë refuzohen me mesazh. |
| „Aplikacioni duhet të punojë në telefon.“ | çka do të thotë „punon“? | **KJ1:** në gjerësi **360 px** të gjitha funksionet përdoren **pa lëvizje horizontale** të faqes. |

## 3.3 Rreziku dhe prioriteti

Rreziku = gjasa që të ketë gabim (1–3) × dëmi nëse ka gabim (1–3).

| Funksioni | Gjasa | Dëmi | Rreziku | Prioriteti |
|---|---|---|---|---|
| Validimi (KF8) | 3 – shumë rregulla | 3 – të dhëna të gabuara në listë | **9** | 1 – i lartë |
| Ruajtja në localStorage (KJ3) | 2 | 3 – humbin të gjitha të dhënat | **6** | 2 – i lartë |
| Ndryshimi dhe fshirja (KF3, KF4) | 2 | 3 – fshihet libri i gabuar | **6** | 3 – i lartë |
| Kërkimi dhe filtri (KF5, KF6) | 2 | 1 – nuk gjendet libri, por ekziston | **2** | 4 – i ulët |

## 3.4 Skenarët e testit

| ID | Skenari (çfarë testohet) | Kërkesat |
|---|---|---|
| SK1 | Verifiko shtimin e librit me të dhëna të vlefshme dhe të pavlefshme. | KF1, KF8 |
| SK2 | Verifiko ndryshimin dhe fshirjen e librit. | KF3, KF4 |
| SK3 | Verifiko kërkimin, filtrimin dhe statistikat. | KF2, KF5, KF6, KF7 |
| SK4 | Verifiko ruajtjen, sigurinë dhe pamjen në telefon. | KJ1–KJ4 |

## 3.5 Klasat e ekuivalencës dhe vlerat kufitare – fusha „Kopje“ (0–50)

| Klasa | Përfaqësuesi | Rezultati i pritur |
|---|---|---|
| E vlefshme: 0–50 | 10 | pranohet |
| E pavlefshme: < 0 | −5 | refuzohet |
| E pavlefshme: > 50 | 70 | refuzohet |
| E pavlefshme: jo numër i plotë | 2,5 | refuzohet |
| E pavlefshme: bosh | (bosh) | refuzohet |

**Vlerat kufitare:** −1 (refuzohet) · **0** (pranohet) · **50** (pranohet) · 51 (refuzohet).

Edhe për „Viti“ (1000 – viti aktual): 999 refuzohet, 1000 pranohet, 2026 pranohet, 2027 refuzohet.

## 3.6 Test cases

Parakushti i përbashkët (për të gjitha, nëse nuk thuhet ndryshe): aplikacioni është hapur dhe ka 5 librat fillestarë.

| ID | Titulli | Lloji | Hapat dhe të dhënat | Rezultati i pritur | Rezultati aktual |
|---|---|---|---|---|---|
| TC-01 | Shfaqja e librave | pozitiv | Hap aplikacionin. | Shfaqen 5 libra, të renditur sipas titullit. | ✅ Kaloi |
| TC-02 | Shtimi i librit të vlefshëm | pozitiv | Titulli „Gjenerali i ushtrisë së vdekur“, autori „Ismail Kadare“, Roman, viti 1963, kopje 2 → Ruaj. | Mesazhi „…u shtua.“; libri del në listë; statistika „tituj“ = 6. | ✅ Kaloi |
| TC-03 | Titulli bosh | negativ | Titulli bosh, autori „X Y“, Roman → Ruaj. | Mesazhi „Titulli duhet të ketë së paku 2 shenja.“; fusha me të kuqe; asgjë nuk shtohet. | ✅ Kaloi |
| TC-04 | Kopjet −1 | negativ / kufi | Libër i vlefshëm me kopje −1. | Refuzohet: „Kopjet duhet të jenë numër i plotë nga 0 deri në 50.“ | ✅ Kaloi |
| TC-05 | Kopjet 0 | pozitiv / kufi | Libër i vlefshëm me kopje 0. | Pranohet. | ✅ Kaloi |
| TC-06 | Kopjet 50 | pozitiv / kufi | Libër i vlefshëm me kopje 50. | Pranohet. | ✅ Kaloi |
| TC-07 | Kopjet 51 | negativ / kufi | Libër i vlefshëm me kopje 51. | Refuzohet me mesazhin e kopjeve. | ✅ Kaloi |
| TC-08 | Viti në të ardhmen | negativ | Libër i vlefshëm me vit 2030. | Refuzohet: „Viti duhet të jetë nga 1000 deri në 2026.“ | ✅ Kaloi |
| TC-09 | ISBN me 12 shifra | negativ | ISBN 978159327950. | Refuzohet: „ISBN duhet të ketë saktësisht 13 shifra.“ | ✅ Kaloi |
| TC-10 | ISBN i përsëritur | negativ | ISBN 9781593279509 (ekziston te Eloquent JavaScript). | Refuzohet: „Ky ISBN ekziston te një libër tjetër.“ | ✅ Kaloi |
| TC-11 | Kërkimi pa dallim shkronjash | pozitiv | Shkruaj „kadare“ te kërkimi (pas TC-02). | Shfaqen 2 libra të Kadaresë. | ✅ Kaloi |
| TC-12 | Kërkimi pa rezultat | i pazakontë | Shkruaj „zzzz“. | Tabela bosh dhe mesazhi „Nuk u gjet asnjë libër.“ | ✅ Kaloi |
| TC-13 | Filtri sipas kategorisë | pozitiv | Zgjidh „Programim“. | Shfaqet vetëm Eloquent JavaScript. | ✅ Kaloi |
| TC-14 | Ndryshimi i librit | pozitiv | Te „Kështjella“ kliko Ndrysho, kopje 5 → Ruaj. | Kopjet bëhen 5; numri i librave nuk ndryshon. | ✅ Kaloi |
| TC-15 | Fshirja e librit | pozitiv | Te „Bazat e fizikës“ kliko Fshij → OK. | Libri zhduket; statistikat përditësohen. | ✅ Kaloi |
| TC-16 | Ruajtja pas rifreskimit | pozitiv | Pas TC-14 dhe TC-15 shtyp F5. | Ndryshimet mbeten. | ✅ Kaloi |
| TC-17 | Teksti si kod (XSS) | i pazakontë / siguri | Titulli `<img src=x onerror=alert(1)>` → Ruaj. | Titulli shfaqet si tekst; nuk hapet asnjë alert. | ✅ Kaloi |
| TC-18 | Pamja në telefon | jofunksional | Hap në gjerësi 390 px. | Asnjë lëvizje horizontale e faqes; tabela lëviz brenda kutisë. | ❌ → ✅ (shih 3.8) |

## 3.7 Matrica e gjurmueshmërisë

| Kërkesa | Test cases |
|---|---|
| KF1 Shtimi | TC-02, TC-05, TC-06 |
| KF2 Shfaqja e renditur | TC-01 |
| KF3 Ndryshimi | TC-14 |
| KF4 Fshirja | TC-15 |
| KF5 Kërkimi | TC-11, TC-12 |
| KF6 Filtri | TC-13 |
| KF7 Statistikat | TC-02, TC-15 |
| KF8 Validimi | TC-03, TC-04, TC-07, TC-08, TC-09, TC-10 |
| KJ1 Telefoni | TC-18 |
| KJ2 Performanca | TC-01 (faqja hapet menjëherë) |
| KJ3 Ruajtja | TC-16 |
| KJ4 Siguria (XSS) | TC-17 |

**Nga kërkesa te testi:** çdo kërkesë ka së paku një test. **Nga testi te kërkesa:** çdo test i përket një kërkese – asnjë test i tepërt.

## 3.8 Shënim: gabimi i gjetur (ekzekutim shtesë)

Gjatë ekzekutimit të TC-18 faqja në telefon ishte **668 px e gjerë** në vend të 390 px, prandaj lëvizte horizontalisht.

- **Shkaku (defekti):** tabela e gjerë e zgjeronte `main`, sepse elementet e grid-it kanë gjerësi minimale automatike.
- **Korrigjimi:** në `style.css` shtova `main > * { min-width: 0; }`.
- **Ritestimi:** gjerësia 390 px – TC-18 kalon. U përsëritën edhe TC-01 deri TC-17 (regresion) – të gjitha kaluan.
