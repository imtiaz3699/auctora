import React from 'react'
import { SafetyCertificateOutlined, ThunderboltOutlined, TrophyOutlined, SearchOutlined } from "@ant-design/icons";
function WhyChooseUs() {
    const features = [
        { icon: <SafetyCertificateOutlined />, t: "Verified sellers", d: "Every seller is identity-checked before they can list a lot." },
        { icon: <ThunderboltOutlined />, t: "Live bidding", d: "See the highest bid and the countdown update in real time." },
        { icon: <TrophyOutlined />, t: "Reserve transparency", d: "Know whether the reserve is met before you bid." },
        { icon: <SearchOutlined />, t: "Find what you collect", d: "Browse by category, price range and ending time." },
    ];
    return (
        <section className="bg-ivory-2">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
                <h2 className="mb-10 max-w-xl text-3xl">Built so buyers and sellers can both relax</h2>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((f) => (
                        <div key={f.t}>
                            <div className="mb-3 text-2xl text-gold-dark">{f.icon}</div>
                            <h3 className="font-serif text-lg">{f.t}</h3>
                            <p className="mt-1 text-sm">{f.d}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
