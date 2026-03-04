const express = require('express');
const hbs = require('hbs');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuración
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views/layouts'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Ruta raíz
app.get('/', (req, res) => {
  res.render('home', { title: 'Inicio' });
});

// Registro (simulado)
app.get('/register', (req, res) => {
  res.render('register', { title: 'Registro' });
});

// Login (simulado)
app.get('/login', (req, res) => {
  res.render('login', { title: 'Iniciar Sesión' });
});

// Dashboard – leer data.json
app.get('/dashboard', (req, res) => {
  let data = { tableros: [] };

  try {
    const jsonData = fs.readFileSync('data.json', 'utf8');
    data = JSON.parse(jsonData);
  } catch (err) {
    console.error('Error leyendo data.json:', err);
  }

  res.render('dashboard', { title: 'Dashboard', ...data });
});

// Añadir nueva tarjeta
app.post('/nueva-tarjeta', (req, res) => {
  const { tableroId, listaId, titulo, descripcion } = req.body;

  if (!titulo?.trim()) {
    return res.status(400).send('El título es obligatorio');
  }

  let data = { tableros: [] };

  try {
    const jsonData = fs.readFileSync('data.json', 'utf8');
    data = JSON.parse(jsonData);
  } catch (err) {
    console.error('Error leyendo data.json:', err);
  }

  // Buscar el tablero y la lista
  const tablero = data.tableros.find(t => t.id == tableroId);
  if (!tablero) return res.status(404).send('Tablero no encontrado');

  const lista = tablero.listas.find(l => l.id === listaId);
  if (!lista) return res.status(404).send('Lista no encontrada');

  // Añadir nueva tarjeta
  const nuevaTarjeta = {
    id: Date.now(), // ID simple
    titulo: titulo.trim(),
    descripcion: (descripcion || '').trim()
  };

  lista.tarjetas.push(nuevaTarjeta);

  // Guardar cambios
  try {
    fs.writeFileSync('data.json', JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error escribiendo data.json:', err);
    return res.status(500).send('Error al guardar la tarea');
  }

  res.redirect('/dashboard');
});

app.listen(PORT, () => {
  console.log(`KanbanPro corriendo en http://localhost:${PORT}`);
});