const { Client } = require('pg');

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

client.connect()
  .then(() => {
    console.log("Connected to the database successfully!");
    return client.query('SELECT NOW()');
  })
  .then(result => {
    console.log("Current time from database:", result.rows[0]);
    client.end();
  })
  .catch(err => {
    console.error('Error connecting to the database', err);
    client.end();
  });
