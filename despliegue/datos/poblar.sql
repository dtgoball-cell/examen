SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS areas (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS solicitudes (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  titulo  VARCHAR(200) NOT NULL,
  area_id INT NOT NULL,
  estado  ENUM('pendiente','en_revision','resuelta') NOT NULL DEFAULT 'pendiente',
  CONSTRAINT fk_solicitudes_area FOREIGN KEY (area_id) REFERENCES areas(id)
);

INSERT INTO areas (nombre) VALUES
  ('Soporte'),
  ('Ventas'),
  ('Infraestructura');

INSERT INTO solicitudes (titulo, area_id, estado) VALUES
  ('Reinicio de servidor',      3, 'pendiente'),
  ('Cambio de contraseña',      1, 'en_revision'),
  ('Cotización de licencias',   2, 'resuelta'),
  ('Instalación de software',   1, 'pendiente'),
  ('Ampliación de disco',       3, 'en_revision');
