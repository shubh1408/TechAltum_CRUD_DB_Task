'use server';

import sql from "./db";

export const insertData = async(name:string,age:number,country:string)=>{
    await sql `insert into users(name,age,country) values(${name},${age},${country})`;
}

export const selectData = async()=>{
    const data=await sql `select * from users`;
    return data
}

export const updateData=async(sno:number,updatedName:string,updatedAge:number,updatedCountry:string)=>{
    await sql `update users set name=${updatedName}, country=${updatedCountry}, age=${updatedAge} where sno=${sno}`
}

export const deleteData=async(sno:number)=>{
    await sql `delete from users where sno=${sno}`
}