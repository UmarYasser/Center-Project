// Load environment variables and start the Express app
const dotenv = require('dotenv');
dotenv.config({ path: 'config.env' });

const app = require('./app');
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log('------------------');
  console.log(`Server listening on PORT ${PORT}`);
});