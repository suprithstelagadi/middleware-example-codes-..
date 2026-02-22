import express from "express";
import { dirname } from "path";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var bandName = "";

// Mount the middleware using express.use()
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));  //app.use() is used to mount middleware in Express
                                                   //bodyparser used is middleware to parse incoming request bodies

 function bandNameGenerator(req, res, next) {
  console.log(req.body);
  bandName = req.body["street"] + req.body["pet"];
  next();
}

app.use(bandNameGenerator);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});




app.post("/submit", (req, res) => {
  res.send(`<h1>Your band name is:</h1><h2>${bandName}✌️</h2>`);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});


/*In Express.js, a route handler is just a function that runs when a specific URL is requested.
  or 
  A route handler is just a function that decides:

What should happen when a user hits a specific route. */