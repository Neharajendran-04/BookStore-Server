const books = require('../model/bookModel')


exports.addBoookController = async(req, res) => {
   console.log("Inside add Book Controller");
  //  get book details from req body
  const {title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category} = req.body
  const uploadImages = req.filter.map(item => item.filename)
  const sellerMail = req.payload
  console.log(uploadImages, sellerMail);
  // check book existing

  
}