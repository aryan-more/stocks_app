import Image from "next/image"
import Link from "next/link"
import React from "react"

interface Props {
    children: React.ReactNode
}

const Layout = ({ children }: Props) => {
    return (
        <main className="auth-layout">
            <section className="auth-left-section scrollbar-hide-default">
                <Link href="/" className="auth-logo">
                    <Image src="/assets/icons/logo.svg" alt="Signalist logo" width={140} height={32} className="h-8 w-auto " />
                </Link>
                <div className="pb-6 lg:pb-8 flex-1">
                    {children}
                </div>
            </section>
            <section className="auth-right-section">

            </section>
        </main>
    )
}

export default Layout