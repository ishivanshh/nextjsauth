import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";


export async function POST(request : NextRequest){
    try {
        await connect();
        const reqBody = await request.json();
        const {username , password, email } = reqBody

        console.log(reqBody);
        // check if user already exists

        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({error : "User already exists"}, {status : 400})
        }

        // hash the password

        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password , salt);

        // create new user

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })

        const savedUser = await newUser.save();
        console.log(savedUser);

        return NextResponse.json({
            message : "user created successfully",
            success : true,
            savedUser
        }, { status: 201 });


    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Something went wrong";
        return NextResponse.json({error : message}, {status : 500 })
    }
}
