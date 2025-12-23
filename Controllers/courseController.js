const {Course} = require('../Models')
const {asyncErHandler} = require('../Middlewares/GlobalErrorHandler')
const {Op} = require('sequelize')
exports.createCourse = asyncErHandler(async (req,res) =>{
    // Req.body: {title,teacherName,grade,price,studentCapacity}

    const course = await Course.create(req.body)

    res.status(201).json({
        status:'success',
        data:course
    })
})

exports.getCourses = asyncErHandler(async(req,res) =>{
    const courses = await Course.findAll()

    res.status(200).json({
        status:'success',
        message:courses.length == 0 ? "No Courses Yet" : undefined,
        length:courses.length,
        data:courses
    })
})

exports.getCourseById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const course = await Course.findByPk(id)

    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${id}`
        })
    }
    
    res.status(200).json({
        status:'success',
        course
    })
})

exports.getCoursesByGrade = asyncErHandler(async(req,res) =>{
    const {grade} = req.params
    if(!grade){
        return res.status(400).json({
            status:'fail',
            message:"Grade parameter is required"
        })
    }
    const courses = await Course.findAll({where:{grade}})

    res.status(200).json({
        status:'success',
        message:courses.length == 0 ? `No Courses found for Grade ${grade}` : undefined,
        length:courses.length,
        data:courses
    })
    
})

exports.liveSearch = asyncErHandler(async(req,res) =>{
    const {q} = req.query
    if(!q){
        return res.status(400).json({
            status:'fail',
            message:"Search query parameter 'q' is required"
        })
    }
    const courses = await Course.findAll({
        where:{
            [Op.or]:{
                teacherName:{[Op.iLike]:`%${q}%`},
                title:{[Op.iLike]:`%${q}%`},
            }
        }
    })

    if(courses.length === 0){
        return res.status(404).json({
            status:'fail',
            message:`No Courses found matching query "${q}"`
        })
    }
    res.status(200).json({
        status:'success',
        length:courses.length,
        data:courses
    })
})

exports.updateCourseById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const course = await Course.findByPk(id)

    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${id}`
        })
    }
    
    await course.update(req.body)


    res.status(200).json({
        status:'success',
        course
    })
})

exports.deleteCourseById = asyncErHandler(async(req,res)=>{
    const {id} = req.params
    const course = await Course.findByPk(id)
    
    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${id}`
        })
    }
    let deletedCourse = course
    await course.destroy()

    res.status(204).json({
        status:'success',
        deletedCourse
    })
})

