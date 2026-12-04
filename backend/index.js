import 'dotenv/config'

import express from 'express'
import cors from 'cors'

import './config/connection.js'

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

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));