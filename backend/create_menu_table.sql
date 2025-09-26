-- SQL untuk membuat tabel menu di database dapur
CREATE TABLE IF NOT EXISTS menu (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    desc TEXT,
    harga NUMERIC(12,2) NOT NULL,
    kategori VARCHAR(50) NOT NULL,
    path_gambar VARCHAR(255),
    deskripsi TEXT,
    available BOOLEAN DEFAULT TRUE
);

CREATE TABLE history (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment VARCHAR(50),
    bills JSONB,
    total NUMERIC(12,2)
);