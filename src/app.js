// this file used for create server

const express = require('express')

const app =express()
app.use(express.json())

const notes=[];

// create API to create and store a note
app.post('/notes',(req,res)=>{
   notes.push(req.body)

    res.status(201).json({
        message:"note created successfully"
    })
})

//create a api to fetch the notes data from server to client side(frontend)

app.get('/notes',(req,res)=>{
   
    res.status(200).json({
        message:"notes fetched successfully",
        notes:notes
        
    })
})

// delete api with the help of dynamic routing(Params)

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index
    delete notes[index]
    res.status(200).json({
        message:"note deleted successfully"
    })
})

// PATCH API to update data on server

app.patch('/notes/:index',(req,res)=>{
    const index = req.params.index
    const description = req.body.description

    notes[index].description = description

    res.status(200).json({
        message:"update successfully"
    })
})


module.exports = app