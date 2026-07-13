const express = require('express');
const pathRouter = require('./path-router');
const checkpointRouter = require('./checkpoint-router');
const path = require('path');

const app = express();

const cors = require('cors');

const port = 8080;

app.use(cors());

app.use('/path', pathRouter);
app.use('/checkpoint', checkpointRouter);
app.use('/files', express.static('uploads', {
    maxAge: '1d'
}));
app.use(express.static('public'))

app.use('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'public', 'index.html')
    );
})
app.use((req, res) => {
    res.sendFile(
        path.join(__dirname, 'public', 'index.html')
    );
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});