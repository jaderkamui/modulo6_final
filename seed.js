const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require('./models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión exitosa a PostgreSQL');

    await sequelize.sync({ force: true });
    console.log('✅ Tablas creadas correctamente');

    const usuario1 = await Usuario.create({
      nombre: 'Jader Muñoz',
      email: 'jader@email.com'
    });

    const usuario2 = await Usuario.create({
      nombre: 'Ana Torres',
      email: 'ana@email.com'
    });

    const tablero1 = await Tablero.create({
      nombre: 'Proyecto KanbanPro',
      descripcion: 'Tablero principal del proyecto',
      usuarioId: usuario1.id
    });

    const tablero2 = await Tablero.create({
      nombre: 'Marketing',
      descripcion: 'Tablero de campañas',
      usuarioId: usuario1.id
    });

    const tablero3 = await Tablero.create({
      nombre: 'Desarrollo App',
      descripcion: 'Tareas de desarrollo',
      usuarioId: usuario2.id
    });

    const lista1 = await Lista.create({
      nombre: 'Pendiente',
      tableroId: tablero1.id
    });

    const lista2 = await Lista.create({
      nombre: 'En Progreso',
      tableroId: tablero1.id
    });

    const lista3 = await Lista.create({
      nombre: 'Completado',
      tableroId: tablero1.id
    });

    await Tarjeta.bulkCreate([
      {
        titulo: 'Diseñar base de datos',
        descripcion: 'Crear modelos y relaciones',
        estado: 'pendiente',
        listaId: lista1.id
      },
      {
        titulo: 'Crear seed.js',
        descripcion: 'Poblar datos iniciales',
        estado: 'en progreso',
        listaId: lista2.id
      },
      {
        titulo: 'Validar prototipo',
        descripcion: 'Revisión del sprint 1',
        estado: 'completado',
        listaId: lista3.id
      }
    ]);

    console.log('✅ Datos de prueba insertados correctamente');
  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error.message);
  } finally {
    await sequelize.close();
    console.log('🔌 Conexión cerrada');
  }
}

seed();