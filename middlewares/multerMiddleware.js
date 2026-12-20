const multer = require('multer')

const storage = multer.diskStorage({
  destination : (req, file, callback) => {
        callback(null, './uploads')
  },
  filename:(req, file, callback) => {
    callback(null, `image-${Date.now()}-${file.originalname}`)
  }

})

const filefilter = (req, file, callback) => {
  if(file.mimetype.startsWith("image/")){
    callback(null, true)
  }else{
    callback(null, false)
  }
}


const multerMiddleware = multer({
  storage, filefilter
})

module.exports = multerMiddleware

// mimetype : 'image/png', 'image/jpg', 'image/jpeg'








