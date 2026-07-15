import express from "express";
import productRouter from "./routes/productRoute";
import userRouter from "./routes/userRoute";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/test", (req, res) => {
  res.send("TEST");
});

app.use(userRouter);
app.use(productRouter);

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
