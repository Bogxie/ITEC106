import e from 'express';
import { db } from '../config/database.js';

export const readStudent = (req, res) => {
    db.query("SELECT * FROM STUDENTS ", (err, result) => {
        if(err){
            res.status(500).json(err);
            return;
        }
        res.json(result);
    });
};

export const readStudentByID = (req, res) => {
    const id = req.params.id;
    db.query("SELECT * FROM STUDENTS WHERE ID = ? ", [id], (err, result) => {
            if(err){
                res.status(500).json(err);
                return;
            }
            res.json(result);
        }
    )
}

export const createStudents = (req, res) => {
    const { FIRSTNAME, LASTNAME, AGE, COURSE} = req.body;
    const sql = "INSERT INTO STUDENTS (FIRSTNAME, LASTNAME, AGE, COURSE) VALUES (?, ?, ?, ?)";
    db.query(sql, [FIRSTNAME, LASTNAME, AGE, COURSE], (err, result) => {
        if (err){
            res.status(500).json(err);
            return;
        }
        res.json(result);
    })
}

export const updateStudentByID = (req, res) => {
    const id = req.params.id;
    const { FIRSTNAME, LASTNAME, AGE, COURSE} = req.body; 

    const sql = "UPDATE STUDENTS SET FIRSTNAME=?, LASTNAME=?, AGE=?, COURSE=? WHERE ID=?";
    db.query(sql, [FIRSTNAME, LASTNAME, AGE, COURSE, id], (err, result) => {
        if(err){
            res.status(500).json(err);
            return;
        }
        res.json(result);
    })
};

export const updateStudentByFirstname = (req, res) => {
    const id = req.params.id;
    const { FIRSTNAME } = req.body;

    const sql = "UPDATE STUDENTS SET FIRSTNAME=? WHERE ID = ?";
    db.query(sql, [FIRSTNAME, id], (err, result) => {
        if(err){
            res.status(500).json(err);
            return;
        }
        res.json(result);
    })
}

export const deleteStudentbyID = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM STUDENTS WHERE ID = ? ", [id], (err, result) => {
        if(err){
            res.status(500).json(err);
            return;
        }
        res.json(result);
    });
};
