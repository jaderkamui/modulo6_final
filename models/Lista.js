const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lista = sequelize.define('Lista', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'listas',
  timestamps: false
});

module.exports = Lista;