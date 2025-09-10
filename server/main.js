import express, { Router } from 'express';
import cors from "cors"

//express
const main = express();
main.use(express.json());
main.use(express.urlencoded({ extended: true }));
//cors
main.use(cors())

//import routes
import router from './routes/auth.route.js';
main.use('/api/auth',router)
//route use 





export default main;