import express from 'express';

const app = express();
app.use(express.json());

app.get('/products',(req,res)=>{
    res.json("This is the get products path")
});
app.post('/products',(req,res)=>{
    res.json("This is the post products path")
});
app.patch('/products',(req,res)=>{
    res.json("This is the patch product path")
});
app.delete('/products',(req,res)=>{
    res.json("This is the delete products path")
});
app.put('/products',(req,res)=>{
    res.json("This is the put products path")
});



app.get('/users',(req,res)=>{
    res.json("This is the get users path")
});
app.post('/users',(req,res)=>{
    res.json("This is the post users path")
});
app.patch('/users',(req,res)=>{
    res.json("This is the patch users path")
});
app.delete('/users',(req,res)=>{
    res.json("This is the delete users path")
});
app.put('/users',(req,res)=>{
    res.json("This is the put users path")
});

app.listen(6060,()=>{
    console.log('http://localhost:6060');
});

