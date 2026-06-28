const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

app.use('/api/stadiums',  require('./routes/stadiumRoutes'));
app.use('/api/clubs',     require('./routes/clubRoutes'));
app.use('/api/players',   require('./routes/playerRoutes'));
app.use('/api/matches',   require('./routes/matchRoutes'));
app.use('/api/transfers', require('./routes/transferRoutes'));

app.use(require('./middleware/errorHandler'));

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => { console.error('Connection error:', err.message); process.exit(1); });