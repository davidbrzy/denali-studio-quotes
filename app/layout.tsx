import { Inter } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";

// Font Awesome config
import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false

// Font Awesome library
import { library } from "@fortawesome/fontawesome-svg-core";
import { far } from "@fortawesome/pro-regular-svg-icons";
import { fas } from "@fortawesome/pro-solid-svg-icons";
library.add(far);
library.add(fas);

const inter = Inter({ subsets: ["latin", "latin-ext"] });

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="cs">
      <body className={inter.className}>{children}</body>
    </html>
  );
}