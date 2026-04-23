import express from 'express';

const index = express();
const port = process.env.port || 3003;

index.get('/', (req, res) => {
  res.json({ message: 'Use path /api/hello!' });
});

index.listen(port)