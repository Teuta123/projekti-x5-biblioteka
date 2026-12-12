-- Biblioteka e Shkollës – struktura e bazës së të dhënave (MySQL 8 / MariaDB)
-- Ekzekuto në phpMyAdmin → SQL, pastaj ekzekuto seed.sql.

CREATE DATABASE IF NOT EXISTS biblioteka CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biblioteka;

DROP TABLE IF EXISTS huazimi;
DROP TABLE IF EXISTS libri;
DROP TABLE IF EXISTS anetari;
DROP TABLE IF EXISTS kategoria;

-- Kategoritë e librave (Roman, Poezi, ...)
CREATE TABLE kategoria (
  kategoria_id INT AUTO_INCREMENT PRIMARY KEY,
  emri VARCHAR(50) NOT NULL UNIQUE
);

-- Librat: secili libër i takon një kategorie (1:N)
CREATE TABLE libri (
  libri_id INT AUTO_INCREMENT PRIMARY KEY,
  titulli VARCHAR(200) NOT NULL,
  autori VARCHAR(100) NOT NULL,
  isbn CHAR(13) UNIQUE,
  viti_botimit SMALLINT,
  kopje INT NOT NULL DEFAULT 1,
  kategoria_id INT NOT NULL,
  CONSTRAINT chk_kopje CHECK (kopje BETWEEN 0 AND 50),
  CONSTRAINT chk_viti CHECK (viti_botimit IS NULL OR viti_botimit >= 1000),
  CONSTRAINT fk_libri_kategoria FOREIGN KEY (kategoria_id) REFERENCES kategoria(kategoria_id)
);

-- Anëtarët e bibliotekës (nxënës, të dhëna fiktive)
CREATE TABLE anetari (
  anetari_id INT AUTO_INCREMENT PRIMARY KEY,
  emri VARCHAR(50) NOT NULL,
  mbiemri VARCHAR(50) NOT NULL,
  klasa VARCHAR(10) NOT NULL,
  email VARCHAR(100) UNIQUE
);

-- Huazimi: tabela ndërmjetëse e marrëdhënies N:M Libri – Anëtari,
-- me atributet e veta (datat). Ka PK të vetin, sepse i njëjti anëtar
-- mund ta huazojë të njëjtin libër disa herë.
CREATE TABLE huazimi (
  huazim_id INT AUTO_INCREMENT PRIMARY KEY,
  libri_id INT NOT NULL,
  anetari_id INT NOT NULL,
  data_huazimit DATE NOT NULL,
  afati DATE NOT NULL,
  data_kthimit DATE NULL,
  CONSTRAINT chk_afati CHECK (afati >= data_huazimit),
  CONSTRAINT fk_huazimi_libri FOREIGN KEY (libri_id) REFERENCES libri(libri_id),
  CONSTRAINT fk_huazimi_anetari FOREIGN KEY (anetari_id) REFERENCES anetari(anetari_id)
);

-- Indeks për kërkimin e shpeshtë sipas titullit
CREATE INDEX idx_libri_titulli ON libri(titulli);
