const express = require('express');
const router = express.Router();

router.get('/hoglandsleden', (req, res) => {
  res.sendFile(__dirname + '/route.json', (err) => {
   if (err) {
       console.log('Error sending file:', err);
       res.status(500).send('File not found');
   }
})
});

module.exports = router;