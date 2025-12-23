const {Enrollment} = require('../Models')
const {asyncErHandler} = require('../Middlewares/GlobalErrorHandler')

exports.createEnrollment =  async(req,res) =>{
    //Req.body: {userId,courseId,status?}
    try{

        const {userId, courseId} = req.body
        if(!userId || !courseId){
            return res.status(400).json({
                status:'fail',
            message:"User ID & course ID are required"
        })
    }

        const enrollment = await Enrollment.create(req.body)
        const user = await Enrollment.sequelize.models.User.findByPk(userId)
        const course = await Enrollment.sequelize.models.Course.findByPk(courseId)
        if(!user){
            return res.status(404).json({
                status:'fail',
                message:`No User found with ID ${userId}`
            })
        }
        
        if(!course){
            return res.status(404).json({
                status:'fail',
                message:`No Course found with ID ${courseId}`
            })
        }
        
        // If the course has reached its student capacity
        const userEnrollmentsCount = await Enrollment.count({where:{userId}})
        console.log('User Enrollments Count:', userEnrollmentsCount)
        
        if(course.studentCapacity <userEnrollmentsCount){
            return res.status(403).json({
                status:'fail',
                message: `This Course's capaicity is full, can't enroll more students`
            })
        }

        res.status(201).json({
            status:'success',
            enrollment
        })
    }catch(e){
        if(e.name =="SequelizeUniqueConstraintError"){
            return res.status(409).json({
                status:'fail',
                message:'This user is already enrolled in this course'
            })
        }
    }
}

exports.getEnrollments = asyncErHandler( async(req,res) =>{
    //Req.body: {userId,courseId,status?}
    const enrollments = await Enrollment.findAll()

    res.status(200).json({
        status:'success',
        message:enrollments.length == 0 ? "No Enrollments Yet" : undefined,
        length:enrollments.length,
        data:enrollments
    })
})

exports.getUserEnrollments = asyncErHandler(async(req,res)=>{
    const {userId} = req.params
    const user  = await Enrollment.sequelize.models.User.findByPk(userId)
    if(!user){
        return res.status(404).json({
            status:'fail',
            message:`No User found with ID ${userId}`
        })
    }
    const enrollments = await Enrollment.findAll({where:{userId}})

    res.status(200).json({
        status:'success',
        message:enrollments.length == 0 ? `No Enrollments found for User ID ${userId}` : undefined,
        length:enrollments.length,
        data:enrollments
    })
})

exports.getCourseEnrollments = asyncErHandler(async(req,res)=>{
    const {courseId} = req.params
    const course = await Enrollment.sequelize.models.Course.findByPk(courseId)
    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${courseId}`
        })
    }
    const enrollments = await Enrollment.findAll({
        where:{courseId},
        include:[{
            model: Enrollment.sequelize.models.User,
            as:'users',
            attributes:['name']
        }]
    })
    
    res.status(200).json({
        status:'success',
        message:enrollments.length == 0 ? `No Enrollments found for Course ID ${courseId}` : undefined,
        length:enrollments.length,
        courseTitle: course.title,
        data:enrollments
    })
})

exports.updateEnrollmentById = asyncErHandler(async(req,res)=>{
    const {id} = req.params
    const enrollment = await Enrollment.findByPk(id)

    if(!enrollment){
        return res.status(404).json({
            status:'fail',
            message:`No Enrollment found with ID ${id}`
        })
    }

    await enrollment.update(req.body)

    res.status(200).json({
        status:'success',
        enrollment
    })
})

exports.deleteEnrollmentById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const enrollment = await Enrollment.findByPk(id)

    if(!enrollment){
        return res.status(404).json({
            status:'fail',
            message:`No Enrollment found with ID ${id}`
        })
    }
    let deletedEnrollment = enrollment
    await enrollment.destroy()
    res.status(200).json({
        status:'success',
        deletedEnrollment
    })
})