import express from 'express';
import { readStudent, readStudentByID, createStudents, updateStudentByID, updateStudentByFirstname, deleteStudentbyID} from "../controllers/studentControllers.js";

export const router = express.Router();

router.get('/', readStudent);

router.get('/:id', readStudentByID);

router.post('/createStudent', createStudents);

router.put('/updateStudent/:id', updateStudentByID);

router.patch('/patchStudent/:id', updateStudentByFirstname);

router.delete('/deleteStudent/:id', deleteStudentbyID);