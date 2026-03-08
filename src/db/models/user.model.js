import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20,
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true,
        minLength:6
    },
    age:{
        type:Number
    },
    gender:{
        type:String,
        enum: ["male","female"],
        default: "male"
    },
    phone:{
        type:String
    },
    profilePicture:{
        type:String
    },
    provider:{
        type:String,
        enum: ["system","google"],
        default: "system"
    },
    confirmed:Boolean,
    otp: {
        type: String 
    },
    otpExpiresAt: {
        type: Date
    }
    
},{
    timestamps:true,
    strictQuery:true //if you find with a field that not exists strictQuery will ignore it
})

const userModel = mongoose.models.user || mongoose.model("user" , userSchema)

export default userModel