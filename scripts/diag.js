require('dotenv').config({path: './../config.env'});
const env = process.env.NODE_ENV || 'development';
const cfg = require('./../config/config.json')[env];
console.log('NODE_ENV =', env);
console.log('config.use_env_variable =', cfg.use_env_variable);
console.log('process.env[use_env_variable] =', process.env[cfg.use_env_variable]);
const { Sequelize } = require('sequelize');
const conn = process.env[cfg.use_env_variable];
if (!conn) {
  console.error('No connection string found');
  process.exit(1);
}
const s = new Sequelize(conn, cfg);
s.authenticate()
  .then(() => s.query('SELECT current_database(), version()'))
  .then(([rows]) => { console.log('DB INFO:', rows); return s.close(); })
  .catch(e => { console.error('AUTH/QUERY ERROR:', e); process.exit(1); });
/**
 * 
 * URL -> postgresql://neondb_owner:npg_nsbgtZ7lUYe1@ep-solitary-sunset-agw2brip-pooler.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
Executing (default): SELECT current_database()
current_database -> [ { current_database: 'neondb' } ]

 */