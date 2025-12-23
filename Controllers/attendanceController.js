const {Attendance} = require('../Models')
const {asyncErHandler} = require('../Middlewares/GlobalErrorHandler')
const {Op} = require('sequelize')
const {sequelize} = require('../Models')
exports.createAttendance =  async(req,res) =>{
    //Req.body: {userId,sessionId,status?}
    try{

        const {userId, sessionId} = req.body
        if(!userId || !sessionId){
            return res.status(400).json({
            status:'fail',
            message:"User ID & session ID are required"
           })
        }

        const attendance = await Attendance.create(req.body)
        const user = await Attendance.sequelize.models.User.findByPk(userId)
        const session = await Attendance.sequelize.models.Session.findByPk(sessionId)
        if(!user){
            return res.status(404).json({
                status:'fail',
                message:`No User found with ID ${userId}`
            })
        }
        
        if(!session){
            return res.status(404).json({
                status:'fail',
                message:`No Session found with ID ${sessionId}`
            })
        }
        
        res.status(201).json({
            status:'success',
            attendance
        })
    }catch(e){
        if(e.name =="SequelizeUniqueConstraintError"){
            return res.status(409).json({
                status:'fail',
                message:'This user is already enrolled in this session'
            })
        }
    }
}

exports.getAttendances = asyncErHandler( async(req,res) =>{
    //Req.body: {userId,sessionId,status?}

    const attendances = await Attendance.findAll()

    res.status(200).json({
        status:'success',
        message:attendances.length == 0 ? "No Attendances Yet" : undefined,
        length:attendances.length,
        data:attendances
    })
})

exports.getAttendanceById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const attendance = await Attendance.findByPk(id)   
    if(!attendance){
        return res.status(404).json({
            status:'fail',
            message:`No Attendance found with ID ${id}`
        })
    }
    res.status(200).json({
        status:'success',
        attendance
    })
})

exports.getAttendancesByUser = asyncErHandler(async(req,res)=>{
    const {userId} = req.params
    const user  = await Attendance.sequelize.models.User.findByPk(userId)
    if(!user){
        return res.status(404).json({
            status:'fail',
            message:`No User found with ID ${userId}`
        })
    }
    const attendances = await Attendance.findAll({where:{userId}})

    res.status(200).json({
        status:'success',
        message:attendances.length == 0 ? `No Attendances found for User ID ${userId}` : undefined,
        length:attendances.length,
        data:attendances
    })
})

exports.getAttendancesByDate = asyncErHandler(async(req,res) =>{
    const {date} = req.params
    if(!date){
        return res.status(400).json({
            status:'fail',
            message:"Date parameter is required"
        })
    }

    const attendaces = await Attendance.findAll({ 
        where: sequelize.where(
            sequelize.fn('DATE', sequelize.col('attendanceDate')),
            '=',date
        )
    })

    res.status(200).json({
        status:'success',
        message:attendaces.length == 0 ? `No Attendances found for Date ${date}` : undefined,
        length:attendaces.length,
        data:attendaces
    })
})

exports.getAttendancesBySession = asyncErHandler(async(req,res)=>{
    const {sessionId} = req.params
    const session = await Attendance.sequelize.models.Session.findByPk(sessionId,
        {include:[
            {
                model: Attendance.sequelize.models.Course,
                as:'courses',
                attributes:['teacherName'],
            }
        ], raw:true}
    )
    if(!session){
        return res.status(404).json({
            status:'fail',
            message:`No Session found with ID ${sessionId}`
        })
    }
    const attendances = await Attendance.findAll({
        where:{sessionId},
        include:[{
            model: Attendance.sequelize.models.User,
            as:'users',
            attributes:['name']
        }]
    })
    console.log(session)
    // const teacherName = session.courses
    res.status(200).json({
        status:'success',
        message:attendances.length == 0 ? `No Attendances found for Session ID ${sessionId}` : undefined,
        length:attendances.length,
        sessionTitle: session.title,
        teacherName: session['courses.teacherName'],
        data:attendances
    })
})



exports.updateAttendanceById = asyncErHandler(async(req,res)=>{
    const {id} = req.params
    const attendance = await Attendance.findByPk(id)

    if(!attendance){
        return res.status(404).json({
            status:'fail',
            message:`No Attendance found with ID ${id}`
        })
    }

    await attendance.update(req.body)

    res.status(200).json({
        status:'success',
        attendance
    })
})

exports.deleteAttendanceById = asyncErHandler(async(req,res) =>{
    const {id} = req.params
    const attendance = await Attendance.findByPk(id)

    if(!attendance){
        return res.status(404).json({
            status:'fail',
            message:`No Attendance found with ID ${id}`
        })
    }
    let deletedAttendance = attendance
    await attendance.destroy()
    res.status(200).json({
        status:'success',
        deletedAttendance
    })
})