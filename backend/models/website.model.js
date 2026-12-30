// import mongoose from "mongoose";
const mongoose = require("mongoose");
const messageSchema = new mongoose.Schema({
    role:{
        type: String,
        enum: ["ai", "user"],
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
    slug: {
    type: String,
    unique: true,
    sparse: true
}

},{timestamps: true})

websiteSchema.pre("validate", function () {
    if (!this.slug) {
        const baseSlug = (this.title || "untitled-website")
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        this.slug = `${baseSlug}-${this._id.toString().slice(-6)}`;
    }
});

const websiteModel = mongoose.model("websites", websiteSchema);
module.exports= websiteModel
console.log("website model is ready to use..!")