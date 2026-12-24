import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dashboardRoutes from "./routes/dashboardRoutes";
import productsRoutes from "./routes/productsRoutes";
import usersRoutes from "./routes/userRoutes";
import expenseRoutes from "./routes/expenseRoutes";
import settingsRoutes from "./routes/settingsRoutes";
import setupSwagger from "./swagger";
import mongoose from "mongoose";

dotenv.config();
const app = express();
app.use(express.json());
app.use(
  helmet.crossOriginResourcePolicy({
    policy: "cross-origin",
  })
);
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL must be defined");
  }
  await mongoose.connect(process.env.MONGO_URL);
  console.log("Connected to MongoDB via Mongoose");
};

// Serverless functions must connect before handling a request.
app.use(async (_req, _res, next) => {
  try {
    await connectDatabase();
    next();
  } catch (error) {
    next(error);
  }
});

setupSwagger(app);

app.use("/dashboard", dashboardRoutes);
app.use("/products", productsRoutes);
app.use("/users", usersRoutes);
app.use("/expenses", expenseRoutes);
app.use("/settings", settingsRoutes);

const PORT = process.env.PORT || 3001;

// Vercel imports this module and expects a handler, so export the app.
export default app;

if (!process.env.VERCEL) {
  connectDatabase()
    .then(() => {
      app.listen(PORT, () =>
        console.log(`Server running on : http://localhost:${PORT}`)
      );
    })
    .catch((error) => {
      console.error("Failed to start server:", error);
      process.exit(1);
    });
}
