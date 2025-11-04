import Link from "next/link";

export default function Footer(){
    return (
        <div className="bg-resada-green p-20 text-beige flex justify-between
        ">
            <Link href="/" className="text-2xl">Luna Wellness Co.</Link>
            <Link href="/admin">Admin</Link>
        </div>
    )
}