class ExpressError extends Error{
    constructor(statuscode, meassage){
        super();
        this.statuscode=statuscode;
        this.meassage=meassage;
    }
}
module.exports=ExpressError;