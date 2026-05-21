import app from './index.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Taxiapp server listening on port ${PORT}`);
});
