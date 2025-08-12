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

app.use(bodyParser.urlencoded({extended: true}));

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.post('/api/shorturl', function(req, res) {
 const original_url = req.body.url;
 const parsedUrl = url.parse(original_url)
 const hostname = parsedUrl.host;
  dns.lookup(hostname, (err, addr)=>{
    if(err) {
      res.json({error: "invalid url"})
    }else{
       res.json({ original_url })
    }
  })
});

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
