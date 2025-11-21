import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Beams  from "@/components/beams-background"
import { GooeyNavigation } from "@/components/gooey-navigation"
import { ThemeProvider } from "@/contexts/theme-context"
import { ThemeToggle } from "@/components/theme-toggle"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kousthubha Yadiyala - Portfolio",
  description: "Dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <div className="beams">
            <Beams
              beamWidth={2.5}
              beamHeight={20}
              beamNumber={14}
              lightColor="#ffffff"
              speed={1.8}
              noiseIntensity={2.25}
              scale={0.25}
              rotation={30}
            />
          </div>
          <GooeyNavigation />
          <ThemeToggle />
          <main className="relative z-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
