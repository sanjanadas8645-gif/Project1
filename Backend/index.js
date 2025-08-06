const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const FormDataModel = require("./models/FormData");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/todo", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get("/todos", async (req, res) => {
  const todos = await FormDataModel.find();
  res.json(todos);
});

app.post("/todos", async (req, res) => {
  const { text } = req.body;
  try {
    const newTodo = new FormDataModel({ text });
    await newTodo.save();
    res.json(newTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.delete("/todos/:id", async (req, res) => {
  try {
    await FormDataModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
