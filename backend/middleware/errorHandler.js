// user try to access non-existing route
export const notFound = (req, res, next) => {
    res.status(404).json({message: `Route not found : ${req.originalUrl}`});
}


// centralized error-handling middleware
// Whenever an error occurs in your routes or controllers and is passed to next(err), this function catches it, logs it, and sends a clean JSON error response back to the client.
export const errorHandler = (err, req, res, next) =>{
    console.log(err);

    const status = 
                res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;


                //500 - server error
                res.status(status).json({
                    message: err.message || "server error",
                });
};