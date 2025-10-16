const listing=require("./models/listing");

module.exports.isLoggedIn=(req,res,next)=>{

    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error", "you must be logged in to Create a listing");
        return res.redirect("/login");
    }
    next();

}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}


// module.exports.isOwner= async(req,res,next)=>{
//   let  { id } = req.params;
//     let Listing= await Listing.findById(id);
//     if(!listing.Owner.equals(res.CurrUser._id)){
//         req.flash("error", "you are not owner of this listing");
//         return redirect(`/listing/${id}`)
//     }
// }