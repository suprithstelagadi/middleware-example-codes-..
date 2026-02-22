import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

// Mount the middleware using express.use()
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));  //app.use() is used to mount middleware in Express
                                                   //bodyparser used is middleware to parse(read) incoming request bodies
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  console.log(req.body);});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

/*In Express.js, when a client sends data (like from a form or JSON), that data goes inside the request body.

But by default, Express cannot read that body directly.

👉 So we use body-parser middleware to read (parse) the incoming data.

🧠 Simple Meaning

Body Parser =

Middleware that converts incoming request body into usable JavaScript object.




🔥 Example Without Body Parser

If a client sends:

{
  "name": "Suprith"
}


And you try:

app.post("/user", (req, res) => {
  console.log(req.body);  // ❌ undefined
});


It won’t work because Express doesn’t understand the body yet.


🚀 Modern Way (Recommended)

In newer versions of Express.js, body-parser is built-in.

So you don’t need to install it separately.

Just use:

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


That’s ittt 😌✨


📌 Difference Between These Two
1️⃣ express.json()

Used for JSON data
(API requests)

2️⃣ express.urlencoded()

Used for HTML form data
(application/x-www-form-urlencoded)

🎯 Real-Life Flow

Client sends data →
Body Parser converts it →
You access using req.body   */