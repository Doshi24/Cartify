import logger from "../utils/logger.js"
import {sql} from '../utils/dbconfig.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const siginup = async(req, res)=>{
    try {
        logger.info("api called siginup")
        const data = req.body
        logger.info("data recived"+JSON.stringify(data))
    
        const encrptypassword = await bcrypt.hash(data.password,10)
        logger.info(`Hashed password: ${encrptypassword}`);
        
        const userexisted = await sql("select * from users where email = 'monil' ")
        if(userexisted.length > 0){
            return res.json({status: "unsuccess", error: "Email already registered", message : "Email already registered"
        });
        }

        const vsql = await sql("INSERT INTO users (email, password , name) values ('"+data.email+"', '"+encrptypassword+"', '"+data.Name+"')")
        logger.info("vsql"+JSON.stringify(vsql))
    
    return res.json({ status: "success", message: `User created with Name ${data.Name} `});
        
    } catch (error) {
        return res.json({ status : "unccess" , message : "Error Creating user", error : error})
    }
}


const login = async(req, res)=>{
    const data =   req.body;
    logger.info("reqbody"+JSON.stringify(req.body))
    const users = await sql(`SELECT * FROM users WHERE email = '${data.email}' and name = '${data.Name}' `)
    ;
    logger.info(`SELECT * FROM users WHERE email = '${data.email}' and name = '${data.Name}' `)
    logger.info("users data "+JSON.stringify(users))
    if (users.length === 0 ) return res.status(401).json({ status: "unsucess", message: "Invalid credentials" });

    const user = users[0]

    const ismatchpassword = await bcrypt.compare(data.password, user.password)
    logger.info("ismathcapddword"+JSON.stringify(ismatchpassword))
    if(!ismatchpassword) return res.status(401).json({ status: "unsucess", message: "Invalid credentials" });


    const accessToken = jwt.sign( 
      { id: user.id, email: user.email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' } // Access token valid for 15 minutes
    );

    const refreshToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: '7d' } // Refresh token valid for 7 days
    );



     return res.status(200).json({
      status: "success",
      message : "Logined successfully",
      accessToken,
      refreshToken,
      user: { id: user.id, email: user.email, Name: user.Name }
    });
};

export {
    siginup, login
}