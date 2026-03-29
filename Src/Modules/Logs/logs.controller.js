import { Router } from "express";
import { createNewLog } from "./logs.service.js";
import { logsCollectionInit } from "../../DB/collections/logs.collection.js";
const router = Router();

router.post("/collection/logs/capped", async (req, res, next) => {
  try {
    const logsCollectionCapped=await logsCollectionInit()
    res.status(200).json(logsCollectionCapped);
  } catch (error) {
    next(error);
  }
});

router.post("/",async(req,res,next)=>{
const { action, bookTitle } = req.body;
  const time=new Date();
  try {
    const newLog = await createNewLog(action, time, bookTitle);
    res.status(200).json(newLog);
  } catch (error) {
    next(error);
  }
})

export {router}