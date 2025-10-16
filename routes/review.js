const express=require("express");
const router=express.Router({ mergeParams: true });
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {reviewSchema}=require("../schema.js");
const Review = require("../models/review.js");
const  Listing=require("../models/listing.js");
const{ isLoggedIn }=require("../middleware.js")


const validateReview =(req,res,next)=>{
       let{error}=reviewSchema.validate(req.body);

      if(error){
           let errMsg= error.details.map((el)=>el.message).join(",");
           throw new ExpressError(400, errMsg);
        }else{
             next();
        }

}

 const reviewcontroller=require("../controller/review.js");
//REVIEW ROUTE => post route

router.post("/" ,isLoggedIn, validateReview, wrapAsync( reviewcontroller.creteReview));

//Delete review route
router.delete("/:reviewId", wrapAsync(reviewcontroller.deleteReview));

module.exports=router;  

