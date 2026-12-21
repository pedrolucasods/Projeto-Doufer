
module.exports = (req,res,next)=>{
    if(req.xhr){
        res.locals.messages = {
            success:[],
            error:[],
            warning:[],
            info:[]
        }
        return next()
    }
    res.locals.messages = {
        success: req.flash('success'),
        error: req.flash('error'),
        warning: req.flash('warning'),
        info: req.flash('info')
    }

    next()
}