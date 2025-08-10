'use client'

import React, { useState } from "react"
import { insertData } from "../serverFunctions"

const Input = () => {

    const [data, setData] = useState({ name: "", age: 0, country: "" })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({ ...data, [e.target.name]: e.target.value })
        console.log(e.target.value);
    }

    const handleClick = async() => {
        await insertData(data.name, data.age, data.country)
        console.log("Data Saved");
        setData({ name: "", age: 0, country: "" })
    }

    return (
        <>
            <h1>Input Details</h1><br />

            Name: <input type="text" name="name" value={data.name} onChange={handleChange} /><br />
            Age: <input type="number" name="age" value={data.age} onChange={handleChange} /><br />
            Country: <input type="text" name="country" value={data.country} onChange={handleChange} /><br /><br />
            <input type="button" value="Input Details" onClick={handleClick} />
        </>
    )
}

export default Input