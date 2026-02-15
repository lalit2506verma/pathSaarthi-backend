import express from "express";
import router from "./router/mainRouter.js"

const app = express();
const PORT = process.env.PORT || 8080;

// Parse client JSON object
app.use(express.json());

app.use("/api", router);

app.listen(PORT, () => {
  console.log("Server is up at port", PORT);
  
})
