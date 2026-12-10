import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password:{
            type: String,
            required: true,
            minlength: 6
        },
        avatar:{
            type: String,
            default: "",
        },
        morningMotivation:{
            type: Boolean,
            default: false,
        },
    },
    //adds - created at, updated at
    {timestamps: true}
);


//PRE-SAVE hook

// - pre means before.
// - save means the document's save operation.
// Therefore:
// This middleware executes before a document is saved to MongoDB.

// - this.isModified("password") : checks if the password field was changed. If you're only updating avatar or name, the password is already hashed, and re-hashing it would corrupt it. So it skips with return next().

// A salt is a random value added during password hashing to make the resulting hash unique, even when two users have the same password. 

// - bcrypt.genSalt(10): generates a random salt.
// 10 : A higher cost factor makes hashing computationally more expensive, which makes brute-force attacks harder.
// await is used because generating the salt is an asynchronous operation. 


// bcrypt.hash(originalPassword, salt) : replaces the original password with the generated hash. 
userSchema.pre("save", async function(){
    if(!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});




// MATCHPASSWORD 
// This method is used when a user tries to log in. 

// bcrypt.compare(plain, this.password); : 
// plain: Password entered by the user.
// this.password: Hashed password stored in the database.

// It returns a Promise that resolves to: true(if password match), false(if does not match) 
userSchema.methods.matchPassword = function (enteredPass){
    return bcrypt.compare(enteredPass, this.password);
}


// Normally, the complete user document would be converted into JSON.
// But we don't want to send the password hash to the frontend.
// Even though it is hashed, it should remain private.
// That's why we override the default toJSON() method.

// this.toObject() converts the Mongoose document into a plain JS object. 
// delete obj.password removes the hash from it. 
// The result is returned, so the password hash never leaks in API responses. 
userSchema.methods.toJSON = function (){
    const obj = this.toObject();
    delete obj.password;
    return obj;
}


export default mongoose.model("UserModel", userSchema);