import { BookOpenCheck } from "lucide-react"
import Link from "next/link"


export default function Navbar(){
    return(
        <>
        <header className="flex flex-col md:flex-row justify-between gap-2 container mx-auto p-5">

            <div className="flex gap-2 items-center justify-center">
                <BookOpenCheck className="h-14 w-24" />
                <h1 className="text-4xl">Zenith</h1>

            </div>
            <ul className="flex flex-col md:flex-row gap-4">
                <li>
                    <Link className="uppercase" href={"/"}>Home</Link>
                </li>
                <li>
                    <Link className="uppercase" href={"/"}>Features</Link>
                </li>
                <li>
                    <Link className="uppercase" href={"/"}>Gallery</Link>
                </li>
                <li>
                    <Link className="uppercase" href={"/"}>About</Link>
                </li>
            </ul>

        </header></>
    )
}