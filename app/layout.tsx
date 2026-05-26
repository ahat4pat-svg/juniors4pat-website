import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Juniors4Pat — Fast Human Intelligence",
  description: "Affordable AI-assisted services, automation, translation, Python scripts and workflow help for freelancers and small businesses.",
  metadataBase: new URL("https://juniors4pat.com"),
  openGraph: {
    title: "Juniors4Pat",
    description: "Remove operational friction. Fast human intelligence for freelancers and small businesses.",
    url: "https://juniors4pat.com",
    siteName: "Juniors4Pat",
    images: [{ url: "/images/juniors4pat-hero-workshop.png", width: 1792, height: 1024 }],
    locale: "en_CA",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Juniors4Pat",
    description: "Fast human intelligence. Practical automation, translation, Python scripts and workflow help.",
    images: ["/images/juniors4pat-hero-workshop.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
