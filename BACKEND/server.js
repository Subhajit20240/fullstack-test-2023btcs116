import express from 'express';
import dbConnect from './config/dbConfig.js';
import dotenv from 'dotenv';
import cors from 'cors';
import contactRouter from './routes/contactRoutes.js';

dotenv.config();
const app = express()


app.use(cors({
origin: [
'http://localhost:5173',
'http://127.0.0.1:5173'
],
credentials: true,
}));

app.use(express.json());


app.get('/', (req, res) => {
res.send('API up');
})

app.use('/api/contact', contactRouter);


dbConnect()


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
console.log(`Server listening on port ${PORT}`)
})
