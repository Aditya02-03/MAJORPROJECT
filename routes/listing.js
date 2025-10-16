const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema}=require("../schema.js");
const  Listing=require("../models/listing.js");
const{isLoggedIn,isOwner}=require("../middleware.js")
const multer  = require('multer')
const { storage }= require("../cloudConfig.js");
const upload = multer({ storage })

const ValidateListing =(req,res,next)=>{
        // console.log(req.body);
        req.body.listing.price = Number(req.body.listing.price);
        if (req.body.listing.image && req.body.listing.image.trim() !== "") {
            req.body.listing.image = {
              filename: "listingimage",
              url: req.body.listing.image
            };
        } else {
            req.body.listing.image = undefined;
        }
     
       let{error}=listingSchema.validate(req.body, { convert: true });
    
    
    if(error){
        console.log(error)
        let errMsg= error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }

}
 const listingcontroller= require("../controller/listing.js");

 router.get("/search", async (req, res) => {
    const query = req.query.q?.trim();
    // console.log("Search query:", query);
  
    try {
      if (!query) {
        // If no query, just show all listings
        const allListing = await Listing.find({});
        // console.log(allListing);
        return res.render("listing/index.ejs", { allListing });
      }
  
      const allListing = await Listing.find({
        $or: [
          { title: { $regex: query, $options: "i" } },
          { location: { $regex: query, $options: "i" } },
        ],
      });
      // console.log(allListing);
  
      res.render("listing/index.ejs", { allListing });
    } catch (err) {
      console.error(err);
      res.status(500).send("Something went wrong");
    }
  });



 router.route("/")
 .get( wrapAsync(listingcontroller.index))
 .post( isLoggedIn,upload.single("listing[image]"),ValidateListing, wrapAsync(listingcontroller.creteListing))


//new route
router.get("/new",isLoggedIn,listingcontroller.renderNewform);

router.route("/:id")
.get(wrapAsync(listingcontroller.showListing))

.delete(isLoggedIn, wrapAsync(listingcontroller.deleteListing));

router.route("/:id/edit").get(isLoggedIn, wrapAsync(listingcontroller.renderEditform))
.post(isLoggedIn, upload.single("listing[image]"), ValidateListing, wrapAsync(listingcontroller.updateListing))




// //Edit route
// router.get("/:id/edit",isLoggedIn, wrapAsync(listingcontroller.renderEditform));

// //update route
// router.post("/:id/edit",isLoggedIn, ValidateListing, wrapAsync(listingcontroller.updateListing));

//delete route
router.delete("/:id",isLoggedIn, wrapAsync(listingcontroller.deleteListing));

// router.get("/search", async (req, res) => {
//     const query = req.query.q; // Get the search text
//     console.log(query);
//     try {
//       // Example: search listings by title or location
//       const listings = await Listing.find({
//         $or: [
//           { title: { $regex: query, $options: "i" } },
//           { location: { $regex: query, $options: "i" } }
//         ]
//       });
  
//       res.render("listings", { listings }); // Render results page
//     } catch (err) {
//       console.error(err);
//       res.status(500).send("Something went wrong");
//     }
//   });
  

module.exports = router;