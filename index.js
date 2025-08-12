require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const dns = require("dns")
const url = require('url')

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Url shortnr API endpoint
app.post('/api/shorturl', function (req, res) {
  const original_url = req.body.url;
  const parsedUrl = url.parse(original_url)
  const hostname = parsedUrl.host;

  dns.lookup(hostname, async (err, addr) => {
    if (err) {
      res.json({ error: "invalid url" })
    } else {
      const BITLY_TOKEN = "50dd162edcbe88a186494cfc0617e589ebc68cfb";

      const response = await fetch("https://api-ssl.bitly.com/v4/shorten", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${BITLY_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          long_url: original_url
        })
      });

      const data = await response.json();
      console.log("Shortened URL:", data.link);
      res.json({ "orignal_url": original_url, "short_url": data.link });
    }
  })
});

app.get('/api/shorturl/*', (req, res) => {
  const original_url = req.params["0"];
  const parsedUrl = url.parse(original_url)
  const hostname = parsedUrl.host;

  if (hostname === null) {
    res.json({ error: "invalid url" })
  } else {
    res.redirect(original_url);
  }
});

app.listen(port, function () {
  console.log(`Listening on port ${port}`);
});
