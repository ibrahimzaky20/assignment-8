import { Router } from "express";
import { createAuthorCollectionImplicit } from "./author.service.js";

const router=Router()

router.post("/",async(req,res,next)=>{
    const {name,nationality}=req.body;
    try {
        const createAuthor=await createAuthorCollectionImplicit(name,nationality);
        res.status(201).json(createAuthor);
    } catch (error) {
     next(error);   
    }
})

export {router};