import express from "express";
import cors from "cors";

const app = express();
const PORT = 5500;

app.use(express.json()); 
app.use(cors({origin: "*"}));

app.post("/", (req, res) => {
  console.log(req.body.username);
  console.log(req.body.password);
  console.log("inside POST /");
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
