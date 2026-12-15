import type {Metadata} from "next";
import "./globals.css";
import {Providers} from "@/components/layout/Providers";
import {Navbar} from "@/components/layout/Navbar";
import {Footer} from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {default:"AXIOM — Interactive Developer Portfolio",template:"%s | AXIOM"},
  description:"An interactive developer portfolio exploring thoughtful interfaces, modern engineering, and real-time 3D.",
  applicationName:"AXIOM",
  openGraph:{title:"AXIOM — Interactive Developer Portfolio",description:"Code, design and real-time 3D. Explore the interactive portfolio.",type:"website"},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body>
    <Providers>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar/>
      {children}
      <Footer/>
    </Providers>
  </body></html>;
}
