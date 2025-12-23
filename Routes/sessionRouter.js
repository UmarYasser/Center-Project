const sessionCon = require('../Controllers/sessionController')
const router = require("express").Router()

router.post('/',sessionCon.createSession)

router.get('/',sessionCon.getSessions)
// router.get('/user/:userId',sessionCon.getUserSessions)
router.get('/course/:courseId',sessionCon.getCourseSessions)

router.patch('/:id',sessionCon.updateSessionById)

router.delete('/:id',sessionCon.deleteSessionById)

module.exports = router