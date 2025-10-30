const express = require('express');
const app = express();

app.use(express.json());

let content=[]
app.post('/save',(req,res)=>{
    const{text}=req.body
    content.push({text})
    res.send('document saved')
})

app.post('/undo',(req,res)=>{
    const{text}=req.body.text
    content.pop()
    res.json('document removed')
})

app.get('/content',(req,res)=>{
    res.json(content)
})

app.listen(3000, () => {
  console.log("Booking live on port 3000");
});