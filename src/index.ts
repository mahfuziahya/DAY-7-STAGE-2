import express from "express";
import productRouter from "./routes/productRoute";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(productRouter);

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
