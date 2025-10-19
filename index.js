import express, { response } from 'express'
import dotenv from 'dotenv'
import database from './database.json' with {type:'json'}
dotenv.config()
const app=express()
app.use(express.json())

app.get('/',(req,res)=>{
res.send('hello')
})

app.get('/patrick',(req,res)=>{
    res.send('<button>click now</button>')
})
const person={
    id:1,
    name:'tubura',
    age:24,
    gender:'M'

}
app.get('/person',(req,res)=>{
    res.sendFile('/Users/nshutipatrick/nodeprject/index.html')
})
app.get('/books',(req,res)=>{
    res.send(database)
})
//  to update
app.post('/books',(req,res)=>{
    const{no,ubwoko,days,publish}=req.body
    database.push({no,ubwoko,days,publish})
    res.send(database)

})

// use the id
app.get('/books/:no',(req,res)=>{
    const newbook=database.find(book=>book.no==req.params.no)
    res.json(newbook)
})
// use get
app.put('/books/:no',(req,res)=>{
    const newbook=database.findIndex(book=>book.no==req.params.no)
    database[newbook]={no:req.params.no,...req.body}
    res.json(database
        [newbook])
})
// to delete
app.delete('/books/:no',(req,res)=>{
    const newbook=database.filter(book=>book.no!=req.params.no)
    res.json({message:'book is deleted',newbook})
})
app.listen(process.env.PORT,()=>console.log(`server is runnning on port ${process.env.PORT}`))

