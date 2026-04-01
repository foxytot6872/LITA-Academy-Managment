import express from "express"
import { create, getAll, read, update, remove } from "../controller/student.js"

const router = express.Router()

router.post("/create", create)
router.get("/getAll", getAll)
router.get("/read/:studentId", read)
router.put("/update/:studentId", update)
router.delete("/delete/:studentId", remove)

export default router
