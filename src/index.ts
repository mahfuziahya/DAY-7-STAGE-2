import express from "express";
import userRouter from "./routes/userRoute";

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// home
app.get("/", (req, res) => {
  res.send("Welcome Express TypeScript");
});

// router
app.use(userRouter);

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
