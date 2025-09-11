import logger from "../utils/logger.js"
import {sql} from '../utils/dbconfig.js'

const getproducts = async(req, res)=>{
    try {
        logger.info("get products api hit")
        const product = req.query;
        logger.info("product get reuest"+JSON.stringify(product))
        let query =  await sql("SELECT * FROM products WHERE 1=1");
        logger.info("query"+JSON.stringify(query))
        return res.json({status: "success", data: query, message : "products fetched successfully"})
    } catch (error) {
        logger.error("error in get products"+error)
        // res.status(500).json({message:"error in get products"})
        return res.json({status: "unsuccess", error: "error in get products", message : "error in get products"})
    }
}
const addproduct = async(req, res)=>{}
const updateproduct = async(req, res)=>{}
const deleteproduct = async(req, res)=>{}
export {getproducts , addproduct, updateproduct, deleteproduct}