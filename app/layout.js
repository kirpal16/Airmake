import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import { ToastProvider } from "@/components/ui/Toast";
import { organizationJsonLd, websiteJsonLd, rootMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = rootMetadata;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface font-sans text-ink">
        <ToastProvider>
          <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
