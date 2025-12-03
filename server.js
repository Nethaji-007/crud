import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(cors({
  origin: ["https://692ffa6b431b06d7ce253d7a--lucent-entremet-0272ef.netlify.app/"],
  credentials: true
}));
app.use(express.json());

// Static folder for images
app.use("/uploads", express.static("uploads"));

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
