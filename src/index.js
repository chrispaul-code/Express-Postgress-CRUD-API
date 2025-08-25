import express from 'express';
// import cors from 'cors'
import dotenv from 'dotenv';
import {Client} from 'pg';

const con=new Client({
    host:"localhost",
    user:"postgres",
    port:5432,
    password:"chris1311",
    database:"demopost"
})

con.connect().then(()=>console.log("connected"))

dotenv.config()
const app=express();

const port = process.env.PORT||5001;

//Middleware
app.use(express.json())
// app.use(cors)

//Routes

app.post('/postData',(req,res)=>{
    const {name,id}=req.body

    const insert_query='INSERT INTO demotable (name,id) VALUES ($1,$2)'

    con.query(insert_query,[name,id],(err,result)=>{
        if(err){
            res.send(err)
        }else{
            console.log(result)
            res.send("POSTED DATA")
        }
    })
})

app.get('/fetchData',(req,res)=>{
    const fetch_query="Select * from demotable"
    con.query(fetch_query,(err,result)=>{
        if(err){
            res.send(err)
        }else{
            console.log(result)
            res.send(result.rows)
        }
    })
})

app.get('/fetchbyId/:id',(req,res)=>{
    const id=req.params.id
    const fetch_query="Select * from demotable where id=$1"
    con.query(fetch_query,[id],(err,result)=>{
        if(err){
            res.send(err)
        }else{
            console.log(result)
            res.send(result.rows)
        }
    })
})

app.put('/update/:id',(req,res)=>{
     const id=req.params.id
     const name=req.body.name
    const update_query="UPDATE demotable SET name=$1 WHERE id=$2"
    con.query(update_query,[name,id],(err,result)=>{
        if(err){
            res.send(err)
        }else{
            // console.log(result)
            res.send('UPDATED')
        }
    })
})

app.delete('/delete/:id',(req,res)=>{
    const id=req.params.id
    const delete_query='DELETE from demotable where id=$1 '
    con.query(delete_query,[id],(err,result)=>{
        if(err){
            res.send(err)
        }else{
            // console.log(result)
            res.send('DELETED')
        }
    })
})
//Error Hnadling Middleware

//Server running 
app.listen(port,()=>{
    console.log(`Server is running on  http:localhost:${port}`)
})
