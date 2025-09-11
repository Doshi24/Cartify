import express from 'express';
import { getproducts , addproduct ,updateproduct ,deleteproduct } from '../controller/product.controller.js';
import { protect } from '../middlerware/Authmiddleware.js';

// router decalaration
const prouter = express.Router();

prouter.route('/getproducts').get(getproducts)
prouter.route('/addproduct').post(protect,addproduct)
prouter.route('/updateproduct/:id').put(protect,updateproduct)
prouter.route('/deleteproduct/:id').delete(protect,deleteproduct)


export default prouter;