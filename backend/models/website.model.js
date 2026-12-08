import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    role:{
        type: String,
        enum: ["AI", "user"],
        required: true
    },
    content:{
        type:String,
        required: true
    }
},{
    timestamps: true
})

const websiteSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "userModel",
        required: true
    },
    title:{
        type: String,
        default: "Untitled Website"
    },
    latestCode:{
        type: String,
        required: true
    },
    conversation:[
        messageSchema
    ],
    deployed:{
        type: Boolean,
        default: false
    },
    deployUrl:{
        type: String
    },
    slug:{
        type:String,
        unique: true
    }

},{timestamps: true})

const websiteModel = mongoose.model("websites", websiteSchema);
module.exports = websiteModel; 
console.log("website model is ready to use..!")