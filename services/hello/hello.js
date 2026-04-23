import express from 'express';

const hello = express();
const port = process.env.port || 3002;

hello.get('/', (req, res) => {
  res.json({ message: 'Hello, you silly goose!' });
});

hello.listen(port);