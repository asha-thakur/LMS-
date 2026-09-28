import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { createCourse } from "../controllers/course.controllers.js";
import { getCreatorCourses } from "../controllers/course.controllers.js";
const router = express.Router();

router.route("/").post( isAuthenticated, createCourse);
router.route("/").get( isAuthenticated, getCreatorCourses);


export default router;
