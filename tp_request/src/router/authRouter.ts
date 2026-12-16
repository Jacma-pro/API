import { Router } from "express";


export const authRouter = Router();

authRouter.post('/register', (req, res) => {
    console.log('hello')
})