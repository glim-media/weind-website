import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Healthcare Medical Service Provider | RCM | Billing & Coding",
  description: "WeInd Provider Solutions specializes in expert revenue cycle management, medical billing, coding, transcription, AR management and other healthcare services.",
  icons: { icon: "/uploads/2024/09/cropped-weind-favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
    <link rel="stylesheet" href="/uploads/elementor/google-fonts/css/roboto.css" />
    <link rel="stylesheet" href="/uploads/elementor/google-fonts/css/robotoslab.css" />
    <link rel="stylesheet" href="/creote/css/bootstrap.min.css" />
    <link rel="stylesheet" href="/creote-addons/css/animate.css" />
    <link rel="stylesheet" href="/creote-addons/css/aos.css" />
    <link rel="stylesheet" href="/creote/css/font-awesome.min.css" />
    <link rel="stylesheet" href="/creote/css/icomoon.css" />
    <link rel="stylesheet" href="/creote/css/wbtheme-css.css" />
    <link rel="stylesheet" href="/creote-addons/css/swiper.min.css" />
    <link rel="stylesheet" href="/home-builder.css" />
    <link rel="stylesheet" href="/header-builder.css" />
    <link rel="stylesheet" href="/footer-builder.css" />
  </head><body>{children}</body></html>;
}






