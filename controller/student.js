const prisma = require("../prisma/prisma")

exports.create = async (req,res) => {
    try{

        const newStudent = await prisma.student.create({
            data:{
                firstname,      
                surname,   
                nickname,  
                age, 
                phone,     
                gender,    
                grade,    
                school,
            }
        })
        res.send("Student created successfully").status(201);
        res.send(newStudent);
    }catch(error){
        console.error(error)
        res.send("Student creation failed").status(500);
    }
}

exports.getAll = async (req,res) => {
    try{
        const students = await prisma.student.findMany()
        res.send(students);
        res.send("Students fetched successfully").status(200);
    }catch(error){
        res.send("Students fetch failed").status(500);
    }
}

exports.read = async (req,res) => {
    try{
        const { studentId } = req.params
        const readStudent = await prisma.student.findUnique({
            where: {
                studentId:studentId
            }
        })
        res.json(readStudent);
        res.status(200);
    }catch(error){
        res.status(500);
    }
}

exports.update = async (req,res) => {
    try{
        const {studentId} = req.params
        const {firstname, surname, nickname, age, phone, gender, grade, school} = req.body
        const updatedStudent = await prisma.student.update({
            where:{
                studentId:studentId
            },
            data:{
                firstnamename, 
                surname, 
                nickname, 
                age, 
                phone, 
                gender, 
                grade, 
                school
            }
        })
        res.json(updatedStudent);
        res.send("Student updated successfully").status(200);
    }catch(error){
        res.status(500)
    }
}

exports.remove = async (req,res) => {
    try{
        const {studentId} = req.params
        const deletedStudent = await prisma.student.delete({
            where: {
                studentId:studentId
            }
        })
    } catch(error){
        res.status(500);
    }
}