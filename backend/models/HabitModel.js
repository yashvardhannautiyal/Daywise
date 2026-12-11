import mongoose from "mongoose";

const CATEGORIES = [
    "Health",
    "Fitness",
    "Learning",
    "Mindfulness",
    "Productivity",
    "Social",
    "Finance",
    "Creative",
    "Other",
];

const habitSchema = new mongoose.Schema(
    {
        userId:{ //fast lookups
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        name:{
            type: String,
            required: true,
            trim: true,
        },
        description:{
            type: String,
            default: "",
            trim: true,
        },
        category:{
            type: String,
            enum: CATEGORIES,
            default: "Other",
        },
        frequency: {
            type: String,
            enum: ["daily", "weekly"],
            default: "daily",
        },
        targetDays:{
            type: Number,
            default: 7,
            min: 1,
            max: 7,
        },
        color:{
            type: String,
            default: "#6366f1"
        },
        icon:{
            type: String,
            default: "🎯"
        },
        isArchived:{ //we don't delete the archived habit we just hide them
            type: Boolean,
            default: false,
        },
        order:{
            type: Number,
            default: 0,
        },
    },
    {timestamps: true}
);

export const HABIT_CATEGORIES = CATEGORIES;
export default mongoose.model("HabitModel", habitSchema);