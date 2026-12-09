import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/connection.js'
import userRoutes from "./routes/userRoutes.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import documentRoutes from "./routes/documentRoutes.js"
import { errorHandler } from "./utils/errors.js"

const app = express();
const PORT = process.env.PORT || 3000;
const allowedOrigins = [
  'https://isaacjcarnes.github.io',
  'http://localhost:5173'
];

//Middleware
app.use(cors({ origin: allowedOrigins }))
app.use(express.json());

app.get('/test', (req, res) => {
    res.json({'message': 'Hello World! (from Server)'})
})
app.use("/", userRoutes);
app.use("/category/", categoryRoutes)
app.use("/document/", documentRoutes);
app.use(errorHandler);


try {
  await connectDB();
  app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
} catch (err) {
  console.error("Could not connect to MongoDB:", err.message);
  process.exit(1);
}
