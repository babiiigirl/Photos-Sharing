const express = require('express')
const app = express()
const cors = require("cors");
const port = 8080
const bodyParser = require("body-parser");
const jsonParser = bodyParser.json();
const models = require("./modelData/models.js");

app.use(cors());
app.use(jsonParser);


app.get('/user/list', (req, res) => {
  res.json(models.userListModel());
});

app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  const user = models.userModel(userId);
  res.json(user);
});

app.get('/photosOfUser/:id', (req, res) => {
    const userId = req.params.id;
    const photos = models.photoOfUserModel(userId);
    res.json(photos);
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})