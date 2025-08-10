'use client'
import { updateData } from "@/app/serverFunctions"
import React, { useState } from "react"
import { useParams } from "next/navigation"

const Edit = () => {
    const [data, setData] = useState({name: "", age: 0, country: "" })
    const id = useParams()

    console.log("id : ",id.id);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({ ...data, [e.target.name]: e.target.value })
        console.log(e.target.value);
    }

    const handleUpdate = async () => {
        try {
            await updateData(Number(id.id),data.name,data.age,data.country)
            console.log("Data Updated Successfully");
            setData({ name: "", age: 0, country: "" })

        } catch (error) {
            console.error("Error in Updateing Data", error)
        }
    }

    return (
        <>
            <h1>Edit Component</h1>
            <hr />
            Name: <input type="text" name="name" value={data.name} onChange={handleChange} /><br />
            Age: <input type="number" name="age" value={data.age} onChange={handleChange} /><br />
            Country: <input type="text" name="country" value={data.country} onChange={handleChange} /><br /><br />
            <input type="button" value="Update Details" onClick={handleUpdate} />
        </>
    )
}

export default Edit