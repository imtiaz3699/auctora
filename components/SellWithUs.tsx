import React from 'react'
import Link from 'next/link'
import { Button } from 'antd'
function SellWithUs() {
    return (
        <section className="bg-navy">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
                <h2 className="max-w-xl text-3xl !text-ivory">Have something to sell? List your first lot today.</h2>
                <Link href="/signup"><Button type="primary" size="large">Create a seller account</Button></Link>
            </div>
        </section>
    )
}

export default SellWithUs
