import mongoose from "mongoose";

const habitLogSchema = new mongoose.Schema(
    { userId:{ //fast lookups
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
                index: true,
            },
            habitId:{
                type: mongoose.Schema.Types.ObjectId,
                ref: "Habit",
                required: true,
                index: true,
            },
            completedDate:{ //YYYY-MM-DD
                type:String,
                required: true
            },
            notes:{
                type:String,
                default: ""
            },
        },
        {timestamps: true}
);

 
//unique id - combination of userId + habitId + completedDate
//ensures user can never accidently check the same habit twice in a day
habitLogSchema.index(
    {   userId: 1,
        habitId: 1,
        completedDate: 1
    },
    {unique: ture}
);


export default mongoose.model("HabitLogModel", habitLogSchema);