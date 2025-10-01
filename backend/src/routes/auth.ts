import { Router, Request, Response } from "express";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from "mysql2/promise";

export const getAuthRoutes = (db:Pool) =>{
    const router = Router()

    //register
    router.post('/register', async (req: Request, res:Response)=>{
        const{username,email,password} = req.body;

        if(!username||!email||!password){
            return res.status(400).json({message:'Please provide all required fields.'});
        }
        try{
            //hash ps
            const salt = await bcrypt.genSalt(10);
            const password_hash = await bcrypt.hash(password,salt);

            //insert new user to database
            const [result] = await db.query(
                'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
                [username,email,password_hash]
            );
            res.status(201).json({message:'User registered sucessfully!'});
        }catch(error:any){
            if (error.code == 'ER_DUP_ENTRY'){
                return res.status(409).json({messsage:'Email or username already exists.'});
            }
            console.error(error);
            res.status(500).json({message:'Server error during registration.'});
        }
    });

    //Login
    router.post('/login', async (req:Request, res:Response)=>{
        const {email,password} = req.body;

        if (!email||!password){
            return res.status(400).json({message:'please provide both username and password'});
        }
        try{
            const[rows] = await db.query('SELECT * FROM users WHERE email = ?',[email]);
            const users = rows as any[];

            if (users.length===0){
                return res.status(401).json({message:'Invalid credentials'});
            }

            const user = users[0];
            const isMatch = await bcrypt.compare(password, user.password_hash);

            if (!isMatch){
                return res.status(401).json({message:'Invalid credentials'});
            }

            const payLoad = {
                user :{
                    id:user.id,
                },
            };

            const secret = process.env.JWT_SECRET;
            if (!secret){
                console.error('JWT_SECRET not defined in .env');
                return res.status(500).json({message:'Server config error'})

            }
            
            jwt.sign(
                payLoad,
                secret,
                {expiresIn: '1h'},
                (err, token) => {
                    if(err) throw err;
                    res.json({token});
                }
            );

        }catch(error){
            console.error(error);
            res.status(500).json({message:'Server error during login.'});
        }
    });
    return router;
}