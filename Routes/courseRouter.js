const courseCon = require('../Controllers/courseController')
const router = require('express').Router()

router.post('/',courseCon.createCourse)

router.get('/',courseCon.getCourses)
router.get('/search',courseCon.liveSearch)
router.get('/id/:id',courseCon.getCourseById)
router.get('/grade/:grade',courseCon.getCoursesByGrade)

router.patch('/:id',courseCon.updateCourseById)

router.delete('/:id',courseCon.deleteCourseById)

module.exports = router