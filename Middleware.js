const Listing = require("./models/listing");


const ExpressError = require("./utils/ExpressError.js");
const {listingSchema,reviewSchema } = require("./schema.js");
const Review = require("./models/reviews.js");


module.exports.isLoggedIn = (req,res,next) =>{
     if(!req.isAuthenticated()){
        // redirectUrl Save
        // after login we can only return to a GET page
        req.session.redirectUrl = req.method === "GET"
            ? req.originalUrl
            : (req.params.id ? `/listings/${req.params.id}` : "/listings");
        req.flash("error","You must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async(req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","This listing does not exist!");
        return res.redirect("/listings");
    }
    if(!listing.owner || !listing.owner.equals(res.locals.currentUser._id)){
        req.flash("error","You are not the Owner of this listing!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req,res,next)=>{

    if (req.file && req.body.listing) {
        req.body.listing.image = {
            url: req.file.secure_url,
            filename: req.file.public_id
        };
    }
    
    let {error} = listingSchema.validate(req.body);
    if(error){
        
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else {
        next();
    }
}

module.exports.validateReview = (req,res,next)=>{


    let {error} = reviewSchema.validate(req.body);
    if(error){
        
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else {
        next();
    }
}

module.exports.isAuthor = async(req,res,next)=>{
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review || !review.author || !review.author.equals(res.locals.currentUser._id)){
        req.flash("error","You are not the Author of this Review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
