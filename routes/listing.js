const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsyc.js");
const {isLoggedIn, isOwner, validateListing} = require("../Middleware.js");
const listingController = require("../controllers/listings.js");
const { route } = require("./signup.js");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single('listing[image]'), 
        validateListing,
        wrapAsync(listingController.createListing)
    );
   
// new route
router.get("/new",isLoggedIn,(listingController.renderNewForm));

router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .patch(isLoggedIn,
        wrapAsync(isOwner),
        upload.single('listing[image]'),
        validateListing,
        wrapAsync(listingController.updateListing))
    .delete(isLoggedIn,wrapAsync(isOwner),wrapAsync(listingController.deleteListing));
// Delete Route

//edit route
router.get("/:id/edit",isLoggedIn,wrapAsync(isOwner),wrapAsync(listingController.editListing));

module.exports = router;