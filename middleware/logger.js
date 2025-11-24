function logger(req,res,next){
    console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.url} ${req.ip}`);
const GET = req.GET;
    if (req.method == GET) {
        next();
    }
    else{
        res.send("This is not a GET call")
    }
}

module.exports = logger;