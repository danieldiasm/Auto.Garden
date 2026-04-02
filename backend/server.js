const express = require('express');
const cors = require('cors');

const soilRoutes = require('./routes/soil');
const pumpRoutes = require('./routes/pump');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/soil', soilRoutes);
app.use('/pump', pumpRoutes);

const srvPort = 8080;

app.listen(srvPort, () => {
  console.log(`Auto.Garden started on port ${srvPort}`);
});
