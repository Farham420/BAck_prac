import mongoose from "mongoose"

 async function ConnectDb() {
    mongoose.connect("mongodb://localhost:27017/my_database")
    .then(()=>{console.log(`Successfully Conected`);
    }).catch((err)=>{
        console.log(`Some Error Occoured ${err}`);
        
    })
}

export default ConnectDb