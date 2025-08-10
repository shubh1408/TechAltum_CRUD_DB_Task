'use client'
import { selectData, deleteData } from "../serverFunctions"
import postgres from "postgres"
import React, { useEffect, useState } from "react"
import Link from "next/link"

const Show = () => {
    const [data, setData] = useState<postgres.Row[]>([])

    useEffect(() => {
        const fetchData = async () => {
            const res = await selectData();
            console.log(res);
            setData(res)
        }
        fetchData()
    }, [])

    const handleDelete = async (sno: number) => {
        await deleteData(sno)
        const deleted = await selectData(); // re-fetch list
        setData(deleted);
    }

    return (
        <>
            <h1>Show Component</h1>
            <hr />
            {
                data.map(row => {
                    return (
                        <div key={row.sno} className="box">
                            <h2>{row.name}</h2>
                            <p>{row.age}</p>
                            <p>{row.country}</p>
                            <input type="button" value="X" onClick={() => handleDelete(row.sno)} />&nbsp;&nbsp;&nbsp;&nbsp;
                            <Link href={'/edit/'+ row.sno}>Edit</Link>
                        </div>
                    )
                })
            }

        </>
    )
}

export default Show