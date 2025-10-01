import { Router, Request, Response } from "express";
import { Pool } from "mysql2/promise";
import { authMiddleware } from "../middleware/authMiddleware";

export const getSnippetsRoutes = (db: Pool) =>{
    const router = Router();

    router.use(authMiddleware);

    //Create snippet
    router.post('/', async (req:Request, res: Response)=>{
        const {title, language, code_content} = req.body;
        const userId = req.user?.id;

        if (!title||!language||!code_content){
            return res.status(400).json({message:'Missing required fields'});
        }
        try{
            const [result] = await db.query(
                'INSERT INTO snippets (user_id, title, language, code_content) VALUES(?,?,?,?)', [userId,title,language,code_content]
            );
            res.status(201).json({message:'Snippet created sucessfully', snippetId:(result as any).insertId});
        }catch(error){
            console.error(error)
            res.status(500).json({message:'Server error creating snippet'});
        }
    });

    //read snippets
    router.get('/', async (req:Request, res:Response)=>{
        const userId = req.user?.id;
        try{
            const [rows] = await db.query('SELECT id, title, language, code_content, created_at FROM snippets WHERE user_id = ? ORDER BY created_at DESC', [userId]);
            res.json(rows);
        }catch(error){
            console.error(error);
            res.status(500).json({message:'Server error fetching snippets'});
        }
    });

    //update snippets
    router.put('/:id', async (req:Request, res:Response)=>{
        const snippetId = req.params.id;
        const userId = req.user?.id;
        const {title, language, code_content} = req.body;

        try{
            const [result] = await db.query(
                'UPDATE snippets SET title = ?, language = ?, code_content = ? WHERE id = ? AND user_id = ?',
                [title, language, code_content, snippetId, userId]
            );
            if ((result as any).affectedRows === 0){
                return res.status(404).json({message:'Snippet not found or not authorised'});
            }
            res.json({messsage:'Snippet updated successfullY!'});
        }catch(error){
            console.error(error);
            res.status(500).json({message:'Server error updating snippet'});
        }
    });

    //delete snippet
    router.delete('/:id', async (req:Request, res:Response)=>{
        const snippetId = req.params.id;
        const userId = req.user?.id;

        try{
            const [result] = await db.query(
                'DELETE FROM snippets WHERE id = ? AND user_id = ?',
                [snippetId, userId]
            );
            if ((result as any).affectedRows===0){
                return res.status(404).json({message:'Snippet not found or user not authorized'});
            }
            res.json({message:'Snippet deleted sucessfully'});
        } catch (error){
            console.error(error);
            res.status(500).json({message:'Server error deleting snippet'});
        }
    });

    return router;

}