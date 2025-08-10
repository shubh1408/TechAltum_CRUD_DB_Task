'use client'

import Link from "next/link"

const Menubar = () => {
    return (
        <>
            <Link href='/' >Home</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link href="/input">Input</Link>&nbsp;&nbsp;&nbsp;&nbsp;
            <Link href='/show'>Show</Link>&nbsp;&nbsp;&nbsp;&nbsp;
        </>
    )
}

export default Menubar