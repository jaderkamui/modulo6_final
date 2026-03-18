const { sequelize, Tablero, Lista, Tarjeta } = require('./models');

async function testCRUD() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión exitosa a PostgreSQL');

    // LEER
    const tablero = await Tablero.findOne({
      where: { nombre: 'Proyecto KanbanPro' },
      include: {
        model: Lista,
        include: Tarjeta
      }
    });

    console.log('\n📋 Tablero con listas y tarjetas:');
    console.log(JSON.stringify(tablero, null, 2));

    // CREAR
    const listaExistente = await Lista.findOne({
      where: { nombre: 'Pendiente' }
    });

    const nuevaTarjeta = await Tarjeta.create({
      titulo: 'Probar CRUD con Sequelize',
      descripcion: 'Insertar tarjeta de prueba',
      estado: 'pendiente',
      listaId: listaExistente.id
    });

    console.log('\n✅ Tarjeta creada:');
    console.log(nuevaTarjeta.toJSON());

    // ACTUALIZAR
    await Tarjeta.update(
      { titulo: 'CRUD probado correctamente' },
      { where: { id: nuevaTarjeta.id } }
    );

    const tarjetaActualizada = await Tarjeta.findByPk(nuevaTarjeta.id);
    console.log('\n✏️ Tarjeta actualizada:');
    console.log(tarjetaActualizada.toJSON());

    // BORRAR
    await Tarjeta.destroy({
      where: { id: nuevaTarjeta.id }
    });

    console.log(`\n🗑️ Tarjeta con ID ${nuevaTarjeta.id} eliminada correctamente`);
  } catch (error) {
    console.error('❌ Error en test CRUD:', error.message);
  } finally {
    await sequelize.close();
    console.log('\n🔌 Conexión cerrada');
  }
}

testCRUD();