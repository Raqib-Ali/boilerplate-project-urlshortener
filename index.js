require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const dns = require("dns")
const url = require('url')
const crypto = require("crypto")

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use(bodyParser.urlencoded({ extended: false }));

app.use('/public', express.static(`${process.cwd()}/public`));

const urlMap = {};
let count = 1

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Url shortnr API endpoint
app.post('/api/shorturl/', function (req, res) {
  const original_url = req.body.url;
  const parsedUrl = url.parse(original_url)
  const hostname = parsedUrl.host;

  if (hostname === null) {
    res.json({ error: "Invalid URL" });
  } else {
    urlMap[count] = original_url;
    res.json({ original_url: original_url, short_url: count });
    count++;
  }
});

app.get('/api/shorturl/:short_url', (req, res) => {
  const short_url = req.params.short_url;
  if (isNaN(Number(short_url))) {
    res.json({ "error": "Wrong format" })
  } else {
    const url = urlMap[short_url]
    if (!url) {
      res.json({ "error": "No short URL found for the given input" });
    } else {
      res.redirect(url);
    }
  }


});

app.listen(port, function () {
  console.log(`Listening on port ${port}`);
});
