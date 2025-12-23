exports.asyncErHandler = (fn) =>{
    return (req,res,next) =>{
        fn(req,res,next).catch(e =>{
            console.log(`\n⭐Error from asyncErHandler: ${JSON.stringify(e)}\n`)
            next(e)
        })
    }
}

/*
// inside your global error handler function
if (err && (err.name === 'SequelizeUniqueConstraintError' || err.name === 'SequelizeValidationError')) {
  const errors = (err.errors || []).map(e => ({ field: e.path || e.field, message: e.message }));
  const statusCode = err.name === 'SequelizeUniqueConstraintError' ? 409 : 400;
  return res.status(statusCode).json({ status: 'fail', errorType: err.name, errors });
}
   */