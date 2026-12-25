const express = require("express");
const router = express.Router();
const wrapAsyc = require("../utils/wrapAsyc");
const passport = require("passport");
const {saveRedirectUrl} = require("../Middleware.js")

const userController = require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignupForm)
// this is an async req because we make changes in Database
.post(wrapAsyc(userController.signup));


router.route("/login")
.get(userController.renderLoginForm)
// passport.auth used to check the user is exist in database or not 
.post(
    saveRedirectUrl,
    passport.authenticate("local",
        {failureRedirect:'/login',
            failureFlash : true}), 
            userController.Login);

router.get("/logout",userController.Logout);

module.exports = router;