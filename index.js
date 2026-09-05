const express = require('express');

const app = express();
const PORT = 2006;
const HOSTNAME = '0.0.0.0';

app.listen(PORT, HOSTNAME, () => {
    console.log(`Server is running at ${HOSTNAME}:${PORT}`);
});