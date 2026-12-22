import type { Metadata } from "next"
import { Schibsted_Grotesk } from "next/font/google"

import "./globals.css"

const fonte = Schibsted_Grotesk({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lady Rosa",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className={`${fonte.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  )
}