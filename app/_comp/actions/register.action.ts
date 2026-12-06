'use server'

import { User } from "@/app/(auth)/register/page";

export async function registerUser(data: User) {

    try {
        const request = await fetch(`${process.env.API}/auth/signup` , {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            const payload = await request.json()
            console.log(payload);
        return request.ok
    } catch {
        return false
    }




}





