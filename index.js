import express from "express";
const app = express();
const port = process.env.PORT || 4000;

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      joke: "What do you call a fake noodle?",
      answer: "An impasta",
    },
    {
      id: 2,
      joke: "What do you call a fake noodle?",
      answer: "An impasta",
    },
  ];
  res.send(jokes);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
