import multer from 'multer';
import { NextFunction, Request, Response } from "express";


const storage = multer.memoryStorage();

//העלאת קבצי PDF
export const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (!file) {
            return cb(null, true);
        }
        if (file.mimetype !== 'application/pdf') {
            return cb(new Error('The file must be a PDF'));
        }
        cb(null, true);
    }
}).array('documents', 10);

//העלאת קבציי תמונה
export const uploadComplaintImages = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (!file) {
            return cb(null, true);
        }

        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];
        if (!allowedMimeTypes.includes(file.mimetype)) {
            return cb(new Error('Only image files (JPEG, PNG, GIF) are allowed for complaints.'));
        }

        cb(null, true);
    },
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 5 
}}).array('images', 5); 


export function handleFileError(err: any, req: Request, res: Response, next: NextFunction): void {
    if (err && err.message === 'The file must be a PDF') {
        res.status(400).json({ message: 'The file must be a PDF' });
        return;
    }
    res.status(500).json({ message: 'Internal Server Error' });
    return;
}