# 2. Dizajnimi i aplikacionit

## 2.1 Palët e interesit

| Pala | Interesi |
|---|---|
| Bibliotekistja | regjistron dhe gjen librat shpejt |
| Nxënësit | dinë a ka libër të lirë |
| Drejtoria | sheh sa libra ka biblioteka dhe çka duhet blerë |
| Mësimdhënësit | rekomandojnë libra që ekzistojnë në bibliotekë |
| Zhvilluesi (unë) | aplikacion i thjeshtë për t'u mirëmbajtur |

**Teknika e mbledhjes së kërkesave:** **intervista** me bibliotekisten (një person, i duhen detaje) dhe **vëzhgimi** i punës së saj me fletoren. Për nxënësit (shumë persona) do të përdorja **pyetësor**.

## 2.2 Kërkesat funksionale

| ID | Kërkesa |
|---|---|
| KF1 | Bibliotekistja shton libër me titull, autor, kategori, ISBN, vit dhe numër kopjesh. |
| KF2 | Aplikacioni shfaq listën e librave të renditur sipas titullit. |
| KF3 | Bibliotekistja ndryshon të dhënat e një libri. |
| KF4 | Bibliotekistja fshin një libër pas konfirmimit. |
| KF5 | Përdoruesi kërkon libra sipas titullit ose autorit. |
| KF6 | Përdoruesi filtron librat sipas kategorisë. |
| KF7 | Aplikacioni shfaq numrin e titujve, kopjet gjithsej, mesataren e kopjeve dhe vitin e librit më të vjetër. |
| KF8 | Aplikacioni nuk pranon të dhëna të pavlefshme dhe tregon mesazh të qartë gabimi. |

## 2.3 Kërkesat jofunksionale

| ID | Kërkesa |
|---|---|
| KJ1 | **Përdorshmëria:** shihet dhe përdoret mirë në telefon me gjerësi 360 px, pa lëvizje horizontale të faqes. |
| KJ2 | **Performanca:** faqja hapet dhe lista shfaqet për më pak se 2 sekonda. |
| KJ3 | **Qëndrueshmëria:** të dhënat nuk humbin pas rifreskimit ose mbylljes së shfletuesit. |
| KJ4 | **Siguria:** teksti i futur nga përdoruesi nuk ekzekutohet si kod (pa XSS). |

## 2.4 User stories

1. Si **bibliotekiste**, dua të **shtoj një libër të ri**, që të **di çfarë ka biblioteka**.
2. Si **bibliotekiste**, dua të **ndryshoj numrin e kopjeve**, që **lista të jetë e saktë kur blejmë libra**.
3. Si **bibliotekiste**, dua të **fshij një libër të humbur**, që **të mos e kërkojnë nxënësit kot**.
4. Si **nxënës**, dua të **kërkoj sipas autorit**, që të **gjej shpejt librat e tij**.
5. Si **mësimdhënës**, dua të **filtroj sipas kategorisë**, që të **shoh librat e programimit**.
6. Si **drejtor**, dua të **shoh numrin e kopjeve**, që të **planifikoj blerjet**.

## 2.5 Funksionet dhe skica e ekranit

Funksionet: shto · shfaq · ndrysho · fshij · kërko · filtro · statistikat · validimi.

![Wireframe](wireframe.png)

## 2.6 Entitetet, atributet dhe rregullat

| Entiteti | Atributi | Tipi | Rregulla |
|---|---|---|---|
| **kategoria** | kategoria_id | INT | PK, AUTO_INCREMENT |
| | emri | VARCHAR(50) | NOT NULL, UNIQUE |
| **libri** | libri_id | INT | PK, AUTO_INCREMENT |
| | titulli | VARCHAR(200) | NOT NULL |
| | autori | VARCHAR(100) | NOT NULL |
| | isbn | CHAR(13) | UNIQUE (13 shifra) |
| | viti_botimit | SMALLINT | CHECK ≥ 1000 |
| | kopje | INT | NOT NULL, DEFAULT 1, CHECK 0–50 |
| | kategoria_id | INT | FK → kategoria, NOT NULL |
| **anetari** | anetari_id | INT | PK, AUTO_INCREMENT |
| | emri, mbiemri | VARCHAR(50) | NOT NULL |
| | klasa | VARCHAR(10) | NOT NULL |
| | email | VARCHAR(100) | UNIQUE |
| **huazimi** | huazim_id | INT | PK, AUTO_INCREMENT |
| | libri_id | INT | FK → libri, NOT NULL |
| | anetari_id | INT | FK → anetari, NOT NULL |
| | data_huazimit, afati | DATE | NOT NULL, CHECK afati ≥ data_huazimit |
| | data_kthimit | DATE | NULL derisa të kthehet |

**Pse këto tipe:** ISBN është `CHAR(13)` dhe jo numër, sepse nuk llogaritet dhe mund të fillojë me 0; viti është `SMALLINT` sepse është numër i vogël; datat janë `DATE` që të krahasohen (p.sh. vonesa).

## 2.7 Matrica CRUD

| Të dhënat | Bibliotekistja | Nxënësi | Drejtoria |
|---|---|---|---|
| Librat | C R U D | R | R |
| Kategoritë | C R U D | R | R |
| Anëtarët | C R U D | R (vetëm veten) | R |
| Huazimet | C R U | R (vetëm të vetat) | R |

## 2.8 Diagrami ERD

![ERD](erd.png)

Skedarët burimorë: [`erd.drawio`](erd.drawio) (hapet në draw.io) dhe [`schema.dbml`](schema.dbml) (ngjitet në dbdiagram.io).

- **kategoria 1 : N libri** – një kategori ka shumë libra; FK `kategoria_id` është te `libri` (ana „shumë“).
- **libri N : M anetari** përmes tabelës ndërmjetëse **huazimi** – një anëtar huazon shumë libra dhe një libër huazohet nga shumë anëtarë. `huazimi` ka FK te të dyja tabelat dhe atributet e veta (datat).
- `huazimi` ka **PK të vetin** (`huazim_id`) dhe jo çelës të përbërë `(libri_id, anetari_id)`, sepse i njëjti nxënës mund ta huazojë të njëjtin libër më shumë herë.

## 2.9 Normalizimi

**Tabela „e keqe“ – gjithçka në një tabelë:**

| huazim | titulli | autori | kategoria | anetari | klasa | data_huazimit |
|---|---|---|---|---|---|---|
| 1 | Kështjella | Ismail Kadare | Roman | Arta Krasniqi | X-5 | 2026-11-02 |
| 2 | Kështjella | Ismail Kadare | Roman | Elira Gashi | X-4 | 2026-12-01 |
| 3 | Eloquent JavaScript | Marijn Haverbeke | Programim | Arta Krasniqi | X-5 | 2026-12-05 |

**Anomalitë:**
- **e përditësimit:** nëse Arta kalon në klasën XI-5, klasa duhet ndryshuar në çdo rresht të saj; nëse harrohet një rresht, të dhënat bien ndesh;
- **e futjes:** një libër i ri nuk mund të regjistrohet pa u huazuar nga dikush;
- **e fshirjes:** nëse fshihet huazimi i vetëm i Eloquent JavaScript, humbet edhe informacioni se libri ekziston.

**Ndarja:**
- **1NF:** çdo qelizë ka një vlerë (emri dhe mbiemri ndahen; asnjë listë në një qelizë).
- **2NF:** titulli dhe autori varen vetëm nga libri, emri dhe klasa vetëm nga anëtari → tabelat `libri` dhe `anetari`; `huazimi` mban vetëm FK-të dhe datat.
- **3NF:** te `libri` emri i kategorisë do të varej nga kategoria, jo nga libri (varësi transitive) → tabela `kategoria` dhe FK `kategoria_id`.

Rezultati janë 4 tabelat e ERD-së.

## 2.10 Struktura fizike dhe testi i bazës

`database/schema.sql` dhe `database/seed.sql` i ekzekutova në phpMyAdmin (MySQL/MariaDB). U krijuan 4 tabela me 6 kategori, 6 libra, 5 anëtarë dhe 5 huazime.

**Provat me të dhëna të gabuara:**

| Prova | SQL | Çka ndodhi |
|---|---|---|
| FK që nuk ekziston | `INSERT INTO libri (titulli, autori, kopje, kategoria_id) VALUES ('Libër prove','Autor Prove',1,99);` | **Refuzohet:** „Cannot add or update a child row: a foreign key constraint fails“ – kategoria 99 nuk ekziston. |
| Vlerë jashtë CHECK | `... VALUES ('Libër prove','Autor Prove',-1,1);` | **Refuzohet:** „CONSTRAINT chk_kopje failed“ – kopjet nuk mund të jenë negative. |
| UNIQUE | `INSERT INTO kategoria (emri) VALUES ('Roman');` | **Refuzohet:** „Duplicate entry 'Roman'“. |
| NOT NULL | `... VALUES (NULL,'Autor Prove',1,1);` | **Refuzohet:** „Column 'titulli' cannot be null“. |

Kjo tregon se baza vetë i mbron të dhënat edhe nëse aplikacioni gabon.
