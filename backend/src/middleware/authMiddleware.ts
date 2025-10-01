import { Request,Response, NextFunction } from "express";
import Jwt from "jsonwebtoken";

export const authMiddleware = (req:Request, res:Response, next: NextFunction)=>{
    const authHeader = req.header("Authorization");

    if (!authHeader){
        return res.status(401).json({message:'No token, authorization denied'});
    }

    const tokenParts = authHeader.split(' ');
    if (tokenParts.length!==2||tokenParts[0] !=='Bearer'){
        return res.status(401).json({message:'Token is not in correct format'});
    }

    const token = tokenParts[1];

    try{
        const secret = process.env.JWT_SECRET;
        if(!secret){
            throw new Error('JWT_SECRET is not defined');
        }

        const decoded = Jwt.verify(token, secret);

        req.user = (decoded as any).user;

        next();
    }catch (err){
        res.status(401).json({message:'Token is not valid'});
    }
};