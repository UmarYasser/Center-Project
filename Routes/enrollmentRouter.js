const enrollmentCon = require('../Controllers/enrollmentController')
const router = require('express').Router()

router.post('/',enrollmentCon.createEnrollment)

router.get('/',enrollmentCon.getEnrollments)
router.get('/user/:userId',enrollmentCon.getUserEnrollments)
router.get('/course/:courseId',enrollmentCon.getCourseEnrollments)

router.patch('/:id',enrollmentCon.updateEnrollmentById)

router.delete('/:id',enrollmentCon.deleteEnrollmentById)

module.exports = router