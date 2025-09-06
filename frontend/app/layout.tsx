import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Event Management",
  description: "Mini Event Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} container mx-auto p-6`}>
        <h1 className="text-2xl font-bold mb-6">Event Management</h1>
        {children}
      </body>
    </html>
  );
}
