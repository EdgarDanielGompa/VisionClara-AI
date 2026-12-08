import multer from 'multer';

export const subirImagen = multer({
  storage: multer.memoryStorage(), // las imágenes no se guardan en disco
  limits: { fileSize: Math.min(Number(process.env.MAX_FILE_SIZE) || 4194304, 4194304), files: 1, fields: 3 },
}).single('imagen');
