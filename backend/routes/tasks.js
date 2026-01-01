
const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth(), async (req,res)=>{
  res.json(await Task.create({...req.body, user:req.user.id}));
});

router.get("/", auth(), async (req,res)=>{
  res.json(await Task.find({user:req.user.id}));
});

router.delete("/:id", auth(["admin"]), async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.json({message:"Deleted by admin"});
});

module.exports = router;
