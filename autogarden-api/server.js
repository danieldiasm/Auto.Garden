const express = require('express');
const cors = require('cors');

const devicesRoutes = require('./routes/devices');


const app = express();
app.use(cors());
app.use(express.json());

app.use('/devices', devicesRoutes);


const srvPort = 8080;

app.listen(srvPort, () => {
  console.log(`Auto.Garden started on port ${srvPort}`);
});
