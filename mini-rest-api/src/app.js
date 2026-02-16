import express from 'express';
import NOTESCHEEMA from "./models/note.model.js"
const app = express();
app.use(express.json())
app.use(express.urlencoded({ extended: true })); 
app.set("view engine","ejs")
app.post('/create-notes', async (req, res) => {
    const data = req.body
    await NOTESCHEEMA.create({
        title: data.title,
        description: data.description,
        createdat: Date.now()
    })
    let notes = await NOTESCHEEMA.find()
    console.log(notes
        
    )
    res.status(201).render("index",{notes})
})

app.get('/notes', async (req, res) => {
    try {
        let notes = await NOTESCHEEMA.find()
        res.render('index',{notes})
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

app.put('/notes:id', async (req, res) => {
    const UPdateNote = await NOTESCHEEMA.findOneAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    res.json(UPdateNote)

})

app.delete('/notes/:id',async(req,res)=>{
   
    try {
         const id = req.params.id
       const DeletedNote= await NOTESCHEEMA.findByIdAndDelete(id)
        res.json({message:"Note Deleted Successfully "})
    } catch (error) {
        res.json({
            error:error.message
        })
    }
})

export default app; 

