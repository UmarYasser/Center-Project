const {User} = require('../Models')
const {asyncErHandler} = require('../Middlewares/GlobalErrorHandler')
const {Op} = require('sequelize')
exports.createUser = asyncErHandler(async(req,res)=>{
    //req.body: {name,grade,phoneNumber,parentPhNumber}
    // let allowedFields = ['name','grade','phoneNumber','parentPhNumber']
    // let filteredReq = Object.keys(req.body)
    //             .filter(el => allowedFields.includes(el))
    //             .reduce((obj,key) =>{
    //                 obj[key] = req.body[key]
    //                 return obj
    //             },{}) ⭐Sequelize ignores unrecognized fields automatically

    // console.log(filteredReq)
    const user = await User.create(req.body)

    res.status(201).json({
        status:'success',
        data:user
    })
})

exports.getAllUsers = asyncErHandler(async(req,res)=>{
    const users = await User.findAll()
    res.status(200).json({
        status:'success',
        message:users.length == 0 ? "No Users Yet" : undefined,
        legnth:users.length,
        data:users
    })
})

exports.getUserById = asyncErHandler(async(req,res)=>{
    const {id} = req.params
    const user = await User.findByPk(id)    
    if(!user){
        return res.status(404).json({
            status:'fail',
            message:`No user found with ID: ${id}`
        })
    }

    res.status(200).json({
        status:'success',
        data:user
    })
})

exports.liveSearch = asyncErHandler(async(req,res) =>{
    const {q} = req.query
    console.log(q)
    if(!q){
        return res.status(400).json({
            status:'fail',
            message:"Query parameter 'q' is required for live search"
        })
    }
    const users = await User.findAll({
        where:{
            name:{
                [Op.iLike]:`%${q}%`
            }
        }
    })
    res.status(200).json({
        status:'success',
        message:users.length == 0 ? `No Users found matching "${q}"` : undefined,
        length:users.length,
        data:users
    })
})

exports.updateById = asyncErHandler(async(req,res)=>{
    const user = await User.findOne({where:{id:req.params.id}})
    if(!user){
        return res.status(404).json({
            status:'fail',
            message:'No User was found with this ID'
        })
    }
    const {name,age,role,email} = req.body
    await user.update(req.body)
    // user.name = name
    // user.age = age
    // user.role = role
    // user.email = email
    await user.save()
    res.status(200).json({
        status:'success',
        data:user        
    })
})

exports.deleteById = asyncErHandler(async(req,res) =>{
    const user = await User.findOne({where:{id:req.params.id}})
    await user.destroy()
    if(!user){
        return res.status(404).json({
            status:'fail',
            message:'No User was found with this ID'
        })
    }
    res.status(200).json({
        status:'success',
        data:user
    })
})

/* Versionized Database */