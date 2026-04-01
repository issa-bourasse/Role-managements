const router = require("express").Router()
const Course = require("../models/Course")
const {protect , authorize} = require("../middelware/auth")


// Create course
router.post("/",protect,authorize('instructor','admin'), async (req,res) => {
    const course = await Course.create({
        ...req.body,
        instructor:req.user.id
    })
    res.json({message:"Course created",course})
})

// Get all courses
router.get("/",async (req,res) => {
    const courses = await Course.find().populate("instructor")
    res.json({message:"Courses fetched",courses})
})

// ENroll in course
router.post("/enroll/:id",protect,authorize('student'), async (req,res) => {
    const course = await Course.findById(req.params.id)
    course.students.push(req.user.id)
    await course.save()
    res.json({message:"Enrolled in course",course})
})

//delete course just admin
router.delete("/:id",protect,authorize('admin'), async (req,res) => {
    await Course.findByIdAndDelete(req.params.id)
    res.json({message:"Course deleted"})
})

//instructor can delte his courses
router.delete("/instructor/:id",protect,authorize('instructor'), async (req,res) => {
    const course = await Course.findById(req.params.id)
    if(course.instructor.toString() !== req.user.id){
        return res.status(403).json({message:"Forbidden"})
    }
    await Course.findByIdAndDelete(req.params.id)
    res.json({message:"Course deleted"})
})




module.exports = router