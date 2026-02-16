const express = require("express")
const http = require("http")
const {Server} = require("socket.io")

const app = express()
const server = http.createServer(app)
const io =new Server(server)


app.get('/',(req,res)=>{
    res.sendFile(__dirname+"/index.html")
})

io.on("connection",(socket)=>{
    console.log(`userCOnnected ${socket.id}`)

    socket.on("message",(msg)=>{
        console.log(`message ${msg}`);
        socket.emit("reply","REply From server ")
    })

    socket.on("disconnect",()=>{
        console.log(`User Disconnected`);
        
    })
})

server.listen(4500,()=>{console.log(`Server Listen on Port localhost:${4500}`)})