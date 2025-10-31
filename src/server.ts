// NODE MODULES...
import express from 'express';

// CUSTOM MODULES...
import config from '@/config';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(config.PORT, () => {
  console.log(`Server is running on http://localhost:${config.PORT}`);
});
