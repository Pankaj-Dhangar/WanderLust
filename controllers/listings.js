const Listing = require("../models/listing");

const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});


module.exports.index = async (req, res) => {

    const { location,category } = req.query;

     let filter = {};

    if (typeof location === "string" && location.trim() !== "") {
        filter.location = {
            
                $regex: location.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                $options: "i"
            }
        }
    if(category){
        filter.category = category;
    }
    const allListing = await Listing.find(filter); 
    
    res.render("listings/index.ejs", { allListing });

};


module.exports.renderNewForm = (req,res)=>{
    
    res.render("./listings/new.ejs");
};

module.exports.createListing = async(req,res)=>{
    let response = await geocodingClient
    .forwardGeocode({
        query: req.body.listing.location,
        limit: 1
})
  .send();

    if (!req.file) {
        req.flash("error", "Please upload an image.");
        return res.redirect("/listings/new");
    }
    const feature = response.body.features[0];
    if (!feature) {
        req.flash("error", "Location not found. Please enter a valid location.");
        return res.redirect("/listings/new");
    }

    let url = req.file.secure_url;
    let filename = req.file.public_id;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url , filename};

    newListing.geometry = feature.geometry;
    let savedListing = await newListing.save();
    console.log(savedListing);

    req.flash("success" , "New Listing Added !");
    res.redirect("/listings");
};

module.exports.showListing = async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({
        path:"reviews",
        populate:{
            path:"author",
        },
        })
        .populate("owner");
    if(!listing){
        req.flash("error" , "This listing is Deleted Or Does not exist !");
        return res.redirect("/listings");
    }
    res.render("./listings/show.ejs",{listing , reviews:listing.reviews});
};

module.exports.editListing =async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error" , "This listing is Deleted Or Does not exist !");
        return res.redirect("/listings");
    } 
    let originalImageUrl = listing.image?.url || "";
    originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_250");

    res.render("./listings/edit.ejs",{listing , originalImageUrl});
};

module.exports.updateListing = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    const data = req.body.listing;

    // move the map pin if the location changed
    if (data.location !== listing.location) {
        const response = await geocodingClient
            .forwardGeocode({ query: data.location, limit: 1 })
            .send();
        const feature = response.body.features[0];
        if (!feature) {
            req.flash("error", "Location not found. Please enter a valid location.");
            return res.redirect(`/listings/${id}/edit`);
        }
        listing.geometry = feature.geometry;
    }

    listing.set(data);
    if (req.file) {
        listing.image = { url: req.file.secure_url, filename: req.file.public_id };
    }
    await listing.save();

    req.flash("success" , "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req,res)=>{
    let {id} = req.params;
    const deleted = await Listing.findByIdAndDelete(id);
    console.log(deleted);
    req.flash("success" , "Listing Deleted!");
    res.redirect("/listings");
};
