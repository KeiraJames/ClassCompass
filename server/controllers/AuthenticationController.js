import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import authModel from './models/AuthenticationModel.js'

class AuthenticationController{

    handleNewUser = async(req, res)=>{
        // Handle request object
        const {username, password} = req.body;

        //Call Model
        const users = await authModel.getUsers() // probs inefficent memory wise + check type

        // Check if username is already in the DB
        const foundUser = users.find(item => item.UserName === username)
        if(foundUser) return res.status(409).json({'message': `Username ${username} already in DB`});

        // If usernames okay, hash password
        const hashedPwd = await bcrypt.hash(password, 10) /// 10 salt rounds

        //Store in DB
        //insert User name --> return user id
        // Store password usig userID

        //return response




    }

    handleLogin = async(req, res)=>{

    }


}