-- Të dhëna FIKTIVE për testim. Asnjë e dhënë reale personale.
USE biblioteka;
SET NAMES utf8mb4;

INSERT INTO kategoria (emri) VALUES
 ('Roman'), ('Poezi'), ('Shkencë'), ('Programim'), ('Histori'), ('Për fëmijë');

INSERT INTO libri (titulli, autori, isbn, viti_botimit, kopje, kategoria_id) VALUES
 ('Kështjella', 'Ismail Kadare', NULL, 1970, 3, 1),
 ('Lahuta e Malcís', 'Gjergj Fishta', NULL, 1937, 1, 2),
 ('Eloquent JavaScript', 'Marijn Haverbeke', '9781593279509', 2018, 2, 4),
 ('Bazat e fizikës', 'Arben Hoxha', NULL, 2015, 4, 3),
 ('Përrallat e gjyshes', 'Drita Berisha', NULL, 2020, 2, 6),
 ('Historia e qytetit tonë', 'Blerim Krasniqi', NULL, 2011, 1, 5);

INSERT INTO anetari (emri, mbiemri, klasa, email) VALUES
 ('Arta', 'Krasniqi', 'X-5', 'arta.k@shkolla.test'),
 ('Dren', 'Berisha', 'X-5', 'dren.b@shkolla.test'),
 ('Elira', 'Gashi', 'X-4', 'elira.g@shkolla.test'),
 ('Fatos', 'Hoxha', 'XI-2', 'fatos.h@shkolla.test'),
 ('Gresa', 'Morina', 'X-1', 'gresa.m@shkolla.test');

INSERT INTO huazimi (libri_id, anetari_id, data_huazimit, afati, data_kthimit) VALUES
 (1, 1, '2026-11-02', '2026-11-16', '2026-11-14'),
 (3, 2, '2026-11-20', '2026-12-04', NULL),
 (1, 3, '2026-12-01', '2026-12-15', NULL),
 (5, 4, '2026-12-03', '2026-12-17', NULL),
 (1, 1, '2026-12-05', '2026-12-19', NULL);
