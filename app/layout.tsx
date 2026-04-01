import './globals.css';
import {Inter} from "next/font/google";

export const metadata = {
  title: "Lone Expert",
  description: "A portfolio website for Lone Expert, a software developer specializing in web development and design.",
}

const inter = Inter({
  subsets: ['latin'],
  fallback: ['Arial', 'sans-serif'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={` ${inter.className} bg-black`}>
        {children}
      </body>
    </html>
  )
}