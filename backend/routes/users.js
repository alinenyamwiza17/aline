const express=require('express');
const router=express.Router()
const db=require('../db');
router.get('/',(req,res)=>{
 db.query("SELECT * FROM users",(error,result)=>{
    if(error) return res.status(500).send(err);
    res.json(result);
})
})
module.exports=router;
