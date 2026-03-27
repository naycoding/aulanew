import express from 'express';

const app = express();

app.get('/', (req, res)=>{
    res.send("Serivdor Rodando na Nuvem 🥵🚀");
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log("Servidor RODANDO MEOOOOOOOO")
})