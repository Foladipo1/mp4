import type { Metadata } from "next";
import {ReactNode} from "react";
import Header from "../components/Header";

export default function RootLayout({children }: { children: ReactNode }) {
    return (
        <html lang="en">
        <body className="bg-white">
        < Header  />
        {children}
        </body>
        </html>
    )
}