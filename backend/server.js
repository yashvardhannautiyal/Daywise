import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import habitRoutes from "./routes/habitRoutes.js";
import logRoutes from "./routes/logRoutes.js";

//express app
const app = express();

//ALLOWED URL's
// Splits the string by commas so you can list multiple frontend URLs(e.g., https://myapp.com, https://myapp.com)
// Removes accidental extra spaces (.trim()) and empty entries (.filter(Boolean)), giving you a clean array of approved URLs.

const allowedOrigins = (process.env.CLIENT_URL || "")
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean);



// By default, browsers block one website (like your React frontend) from talking to a server on a different address (your Node.js backend). This code tells the bouncer who is allowed inside.

const corsOptions = {// store all our security rules in one place.

    // function runs to check who they are
    //origin: The website address making the request (for example, http://localhost:3000)
    //cb (callback) : to let them in or block them
    origin(origin, cb){
        // If there is no website address attached to this request, let it in anyway 
        if(!origin) return cb(null, true);


        //If the request is coming from your own computer (localhost or 127.0.0.1), let it in
        if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return cb(null, true);
        }

        // Check our list (allowedOrigins). If the website is on that list, let it in
        if(allowedOrigins.includes(origin)){
            return cb(null, true);
        }

        //block them and send error
        // This stops random, unauthorized websites on the internet from secretly making requests to your server.

        return cb(new Error(`Origin ${origin} not allowed by CORS`));
    },

    // Allow the frontend to send cookies and login tokens along with the request
    credentials: true,

    //Only allow these specific actions
    methods: ["GET", "PUT", "POST", "DELETE", "OPTIONS"],

    // Only allow requests that include these two labels (headers) 
    // Content-Type = Tells the server what kind of data is being sent (usually JSON)
    // Authorization = Where the user's secret login token (like a JWT) is attached 
    allowedHeaders: ["Content-Type", "Authorization"],
};



//ATATCH MIDDLEWARE TO THE APP

// Turns on the CORS "bouncer" rules (corsOptions) you just configured for every incoming request to your server
app.use(cors(corsOptions));

//Handles "preflight" checks for every route ("*" means "all URLs")
app.options(/(.*)/, cors(corsOptions));

//tells to use data in JSON format + size of data limit to 1mb so someone can't crash server by sending a massive fake payload
app.use(express.json({limit: "1mb"}));


app.get("/api/health", (req, res) =>{
    res.json({status: "ok", 
        time: new Date().toISOString()
    })
});


//all api aoutes are prefixed with /api/auth
app.use("/api/auth", authRoutes);

//all habit routes are prefixed with /api/habit
app.use("/api/habit", habitRoutes);

//all log routes are prefixed with /api/logs
app.use("/api/logs", logRoutes);


app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 8000;

connectDB().then(() =>{
    app.listen(PORT, ()=>{
        console.log(`Server is running on http://localhost:${PORT}`)
    })
});