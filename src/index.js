import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import taxiRouter from './routes/taxi.js';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Taxiapp API is running' });
});

app.use('/api/taxis', taxiRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Taxiapp server listening on port ${PORT}`);
});
