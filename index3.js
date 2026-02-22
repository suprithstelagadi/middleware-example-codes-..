import express from "express";

const app = express();
const port = 3000;

// 2. Create your own logger middleware function
function logger(req, res, next) {
  // 3. Log the request method and URL
  console.log(`${req.method} ${req.url}`);
  // 4. Call next() to pass control to the next middleware
  next();
}

// 5. Mount your middleware function
app.use(logger);

app.get("/", (req, res) => {
  res.send("Hello");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});