import multer from "multer"

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["video/mp4", "video/webm", "video/quicktime"]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Only mp4, webm, and mov video files are allowed"), false)
  }
}

const uploadVideo = multer({
  storage,
  limits: {
    fileSize: 400 * 1024 * 1024,
  },
  fileFilter,
})

export default uploadVideo