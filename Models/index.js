'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require(__dirname + '/../config/config.json')[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  // Decide where the connection string comes from.
  const candidateName = config.use_env_variable;
  const envValue = process.env[candidateName];
  const looksLikeUrl = (s) => typeof s === 'string' && /^(postgres|postgresql):\/\//i.test(s);

  let connectionString = undefined;
  if (envValue && envValue.length) connectionString = envValue;
  else if (looksLikeUrl(candidateName)) connectionString = candidateName;

  if (!connectionString) {
    console.error('Sequelize connection string missing. Debug info:');
    console.error('  NODE_ENV =', process.env.NODE_ENV || 'undefined');
    console.error('  config.use_env_variable =', candidateName);
    console.error('  process.env[' + candidateName + '] =', envValue);
    throw new Error('Missing database connection string. Ensure dotenv runs before models are required and that the env var exists.');
  }

  sequelize = new Sequelize(connectionString, config);
} else {
  sequelize = new Sequelize('Center', 'postgres', 'sql_professional', {
    host: 'localhost',
    dialect: 'postgres'
  });
}

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
