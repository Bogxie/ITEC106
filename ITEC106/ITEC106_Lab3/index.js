import express from 'express';
import dotenv from 'dotenv';
import { router } from './Routes/studentRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/students', router);

app.listen(process.env.PORT, () =>{
    console.log("Online na ang backend");
})