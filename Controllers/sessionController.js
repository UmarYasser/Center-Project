const {Session} = require('../Models')
const {asyncErHandler} = require('../Middlewares/GlobalErrorHandler')

exports.createSession =  asyncErHandler(  async(req,res) =>{
    //Req.body: {title,grade,price,studentFees,courseId}
    const {courseId} = req.body
        if(!courseId){
            return res.status(400).json({
                status:'fail',
            message:"Course ID is required"
        })
    }

    const session = await Session.create(req.body)
    const course = await Session.sequelize.models.Course.findByPk(courseId)
    
    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${courseId}`
        })
    }
    
    res.status(201).json({
        status:'success',
        session
    })
})

exports.getSessions = asyncErHandler( async(req,res) =>{
    //Req.body: {userId,courseId,status?}

    const sessions = await Session.findAll()

    res.status(200).json({
        status:'success',
        message:sessions.length == 0 ? "No Sessions Yet" : undefined,
        length:sessions.length,
        data:sessions
    })
})


// ⭐In attendances
// exports.getUserSessions = asyncErHandler(async(req,res)=>{
//     const {userId} = req.params
//     const user  = await Session.sequelize.models.User.findByPk(userId)
//     if(!user){
//         return res.status(404).json({
//             status:'fail',
//             message:`No User found with ID ${userId}`
//         })
//     }
//     const sessions = await Session.findAll({where:{userId}})

//     res.status(200).json({
//         status:'success',
//         message:sessions.length == 0 ? `No Sessions found for User ID ${userId}` : undefined,
//         length:sessions.length,
//         data:sessions
//     })
// })

exports.getCourseSessions = asyncErHandler(async(req,res)=>{
    const {courseId} = req.params
    const course = await Session.sequelize.models.Course.findByPk(courseId)
    if(!course){
        return res.status(404).json({
            status:'fail',
            message:`No Course found with ID ${courseId}`
        })
    }

    const sessions = await Session.findAll({
        where:{courseId},
        include:[{
            model: Session.sequelize.models.Course,
            as:'courses',
            attributes:['teacherName']
        }]
    })
    
    res.status(200).json({
        status:'success',
        message:sessions.length == 0 ? `No Sessions found for Course ID ${courseId}` : undefined,
        length:sessions.length,
        courseTitle: course.title,
        data:sessions
    })
})

exports.updateSessionById = asyncErHandler(async(req,res)=>{
    const {id} = req.params
    const session = await Session.findByPk(id)

    if(!session){
        return res.status(404).json({
            status:'fail',
            message:`No Session found with ID ${id}`
        })
    }

    await session.update(req.body)

    res.status(200).json({
        status:'success',
        session
    })
})

exports.deleteSessionById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const session = await Session.findByPk(id)

    if(!session){
        return res.status(404).json({
            status:'fail',
            message:`No Session found with ID ${id}`
        })
    }
    let deletedSession = session
    await session.destroy()
    res.status(200).json({
        status:'success',
        deletedSession
    })
}) 