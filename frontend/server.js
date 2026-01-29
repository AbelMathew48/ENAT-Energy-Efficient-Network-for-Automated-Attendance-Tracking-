const express = require('express');
const path = require('path');
const app = express();

app.use(express.static('.'));

const PORT = 5500;
app.listen(PORT, () => {
    console.log(`Frontend server running on port ${PORT}`);
});
