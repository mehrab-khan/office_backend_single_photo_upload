import mongoose from "mongoose";

const officerSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    uid : {
        type : Number,
        required : true
    },
    phone : {
        type : Number,
        required : true
    },
    image : {
        type : String
    }
})

const officerModel = mongoose.model('officerList',officerSchema)

export default officerModel