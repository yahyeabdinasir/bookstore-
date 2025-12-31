import mongoose, { model } from "mongoose";
import bcrypt from "bcrypt";

const TestSchema = mongoose.Schema({
    username:{
        type:"string",
        // required:"true"
    },
    email:{
        // unique:true,
        type:"string",
        required:"true"
    },
    password:{
        select:"false",
        type:"string",
        required:"true"
    }
})

TestSchema.pre("save", async function (next) {


    if(!this.isModified("password")){
        return next();
    }

try {
    
    const salt =  await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password,salt);
    return next();
        
} catch (error) {
    return next(error);
    
}

})


const testModel =  model("testModel" , TestSchema)
export default testModel;
