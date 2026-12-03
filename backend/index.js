import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 3000;

const corsOptions = {
    origin: process.env.ORIGIN
}

app.use(cors(corsOptions));

app.get('/', (req, res) => {
    res.json('Hello World! (from Server)')
})

app.listen(port, () => {
    console.log('Server running on port: ' + port)
})