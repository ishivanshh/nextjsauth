import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcrytjs from "bcryptjs";



connect()


export async function POST(request : NextRequest){
    try {
        const reqBody = await request.json();
        const {username , password, email } = reqBody

        console.log(reqBody);
        // check if user already exists

        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({error : "User already exists"}, {status : 400})
        }

        // hash the password

        const salt = await bcrytjs.genSalt(10)
        const hashedPassword = await bcrytjs.hash(password , salt);

        // create new user

        const newUser = new User({
            username,
            email,
            password
        })

        const savedUser = await newUser.save();
        console.log(savedUser);

        return NextResponse.json({
            message : "user created successfully",
            success : true,
            savedUser
        });


    } catch (error:any) {
        return NextResponse.json({error : error.message}, {status : 500 })
    }
}