import express from 'express';
import logger from '../utils/logger.js';
import {login, siginup} from '../controller/Auth.contoller.js'

// router decalaration
const router = express.Router();

router.route('/').get(siginup)
router.route('/').post(login)


export default router;