import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Socius Pro - Premium Social Media Agency',
  description: 'Socius Pro is a leading social media agency offering tailored strategies, content creation, and managed campaigns for brands seeking exceptional digital growth and engagement.',
  openGraph: {
    "title": "Socius Pro - Premium Social Media Agency",
    "description": "Unlock your brand's full potential with Socius Pro's expert social media marketing services.",
    "url": "https://www.sociuspro.com",
    "siteName": "Socius Pro",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/business-person-hand-holding-financial-statistics-displayed-t_1150-772.jpg",
        "alt": "Social Media Dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Socius Pro - Premium Social Media Agency",
    "description": "Unlock your brand's full potential with Socius Pro's expert social media marketing services.",
    "images": [
      "http://img.b2bpic.net/free-photo/business-person-hand-holding-financial-statistics-displayed-t_1150-772.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
