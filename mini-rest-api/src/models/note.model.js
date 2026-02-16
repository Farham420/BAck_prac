import {Schema,model} from "mongoose";

const  NoteScheema = new Schema ({
    title:String,
    description:String,
    createdat:Date

})

const NOTESCHEEMA = model("note",NoteScheema)

export default NOTESCHEEMA