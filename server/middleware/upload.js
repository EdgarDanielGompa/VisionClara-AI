import multer from 'multer';

export const subirImagen = multer({
  storage: multer.memoryStorage(), // las imágenes no se guardan en disco
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE) || 5242880, files: 1, fields: 3 },
}).single('imagen');
