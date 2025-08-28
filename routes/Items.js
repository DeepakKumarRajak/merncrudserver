const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// create 
router.post('/', async (req,res)=>{
    try{
        const newItem = await Item.create(req.body);
        res.json(newItem);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

// read 
router.get('/', async (req,res)=>{
    try{
        const items = await Item.find();
        res.json(items);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

// update 
router.put('/:id', async (req,res)=>{
    try{
        const updateItem = await Item.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.json(updateItem);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

// delete 
router.delete('/:id', async (req,res)=>{
    try{
        await Item.findByIdAndDelete(req.params.id);
        res.json({message: 'Item Deleted'});
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

module.exports = router;