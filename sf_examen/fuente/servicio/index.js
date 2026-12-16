const http = require('http');
const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: 'utf8mb4',
});

const PORT = 6318;

function json(res, codigo, cuerpo) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(cuerpo));
}

http.createServer(async (req, res) => {
  const ruta = req.url.split('?')[0];

  try {
    if (ruta === '/estado') {
      return json(res, 200, { estado: 'ok' });
    }

    if (ruta === '/api/areas') {
      const [areas] = await db.query('SELECT id, nombre FROM areas ORDER BY id');
      return json(res, 200, areas);
    }

    if (ruta === '/api/solicitudes') {
      const [solicitudes] = await db.query(`
        SELECT s.id, s.titulo, s.estado, s.area_id, a.nombre AS area
        FROM solicitudes s
        JOIN areas a ON a.id = s.area_id
        ORDER BY s.id`);
      return json(res, 200, solicitudes);
    }

    res.writeHead(404);
    res.end();
  } catch (err) {
    json(res, 500, { error: err.message });
  }
}).listen(PORT, '0.0.0.0', () => console.log(`Taller escuchando en puerto ${PORT}`));
