import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import React from "react"
import { MenuBar } from "@/components/menu-bar"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        
        {/* <!-- Google tag (gtag.js) --> */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-MX5L6161BJ" />
        <Script id="google-analytics">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-MX5L6161BJ');
    `}
        </Script>
      </head>

      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" disableSystemTheme>
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[5]">
            {/* <MenuBar /> */}
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
