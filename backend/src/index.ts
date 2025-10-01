import express, {Express, Request, Response} from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';
import { getAuthRoutes } from './routes/auth';
import { getSnippetsRoutes } from './routes/snippets';

dotenv.config();

//Initialize app and set port
const app: Express = express();
const PORT = process.env.PORT || 3001;

//middleware
app.use(cors());
app.use(express.json());

//create database connection Pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit:10,
    queueLimit:0
})

//async fun to test db connection
const testDbConnection = async() =>{
    try{
        const connection = await db.getConnection();
        console.log('Connected to MySql database!');
        connection.release();
    }
    catch(error){
        console.error('Error connecting to database:', error);
    }

}

testDbConnection();


app.get('/', (req: Request, res:Response) =>{
    res.json({message:'Welcome to Codebin API!'})
});

const authRoutes = getAuthRoutes(db);
app.use('/api/auth', authRoutes);

const snippetsRoutes = getSnippetsRoutes(db);
app.use('/api/snippets', snippetsRoutes);

app.listen(PORT, ()=>{
    console.log(`🚀 Server is running on http://localhost:${PORT}`)
});