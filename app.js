if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsmate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");

const session = require("express-session");
const {MongoStore} = require("connect-mongo");

const flash = require("connect-flash");

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const signupRouter = require("./routes/signup.js");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js")

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsmate);
app.use(express.static(path.join(__dirname,("/public"))));


const dbUrl = process.env.ATLASDB_URL;

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter : 24*3600
})

store.on("error",(err) =>{
    console.log("Error in MONGO SESSION",err)
});

const sessionOptions = {
    store : store,
    secret : process.env.SECRET,
    resave : false,
    saveUninitialized : true,
    cookie :{
        maxAge : 1000*60*60*24*3,
        httpOnly : true
    }
}

main()
.then(()=>{
    console.log("Connected to Db!");
})
.catch((err)=>{
    console.log(err)
});

async function main(){
    await mongoose.connect(dbUrl);
}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize()); // initialize password
app.use(passport.session());

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currentUser = req.user; 
    next();
});

// Use static authentication method of model in LocalStragey
passport.use(new LocalStrategy(User.authenticate())); 

// Use static serialize and deserialize of model for passport session support 
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews",reviewsRouter);
app.use("/",signupRouter);

app.all("/*splat",(req,res,next)=>{
    next(new ExpressError (404,"Page not Found!"));
});

app.use((err,req,res,next)=>{
    let{statusCode = 500 , message = "something is Wrong!" } = err;
    res.status(statusCode).render("./listings/error.ejs",{message});
    // res.status(statusCode).send(message);
})
app.listen(port,()=>{
    console.log(`Server is listening to port : ${port}`);
});