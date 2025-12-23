const attendanceCon = require('../Controllers/attendanceController')
const router = require('express').Router()

router.post('/',attendanceCon.createAttendance)

router.get('/',attendanceCon.getAttendances)
router.get('/:id',attendanceCon.getAttendanceById)
router.get('/user/:userId',attendanceCon.getAttendancesByUser)
router.get('/date/:date',attendanceCon.getAttendancesByDate)
router.get('/session/:sessionId',attendanceCon.getAttendancesBySession)

router.patch('/:id',attendanceCon.updateAttendanceById)

router.delete('/:id',attendanceCon.deleteAttendanceById)

module.exports = router     