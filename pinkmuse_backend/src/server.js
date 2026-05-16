const express = require('express');
const cors = require('cors');
const predictionRouter = require('./routes/predictionRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', predictionRouter);

app.listen(PORT, () => {
  console.log(`PinkMuse backend listening on port ${PORT}`);
});
