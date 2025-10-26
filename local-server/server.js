const express = require('express');
let app = express();
const port = 3000;

app.use((request, response, next) => {
    console.log(`${new Date} - ${request.method} request for ${request.url}`);
    next();
});

app.use(express.static('../public'));

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});