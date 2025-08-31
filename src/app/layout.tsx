import type { Metadata } from "next";
import { Poppins, Roboto, Roboto_Serif } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});

const roboto = Roboto({
    variable: "--font-roboto",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});
const robotoSerif = Roboto_Serif({
    variable: "--font-roboto-serif",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Virtual Classroom",
    description: "Online learning platform for students and teachers",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${poppins.variable} ${roboto.variable} ${robotoSerif.variable} antialiased bg-gray-50 text-gray-800`}
            >
                {children}
            </body>
        </html>
    );
}
