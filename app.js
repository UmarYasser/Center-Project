const express = require('express')
const app = express()
const {sequelize} = require('./Models')
const userRouter = require('./Routes/userRouter')
const courseRouter = require('./Routes/courseRouter')
const enrollmentRouter = require('./Routes/enrollmentRouter')
const sessionRouter = require('./Routes/sessionRouter')
const attendanceRouter = require('./Routes/attendanceRouter')



async function main(){
    await sequelize.authenticate()
    console.log('⭐Database connected successfully')
}

main()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/api/v1/users',userRouter)
app.use('/api/v1/courses',courseRouter)
app.use('/api/v1/enrollments',enrollmentRouter)
app.use('/api/v1/sessions',sessionRouter)
app.use('/api/v1/attendances',attendanceRouter)

module.exports = app