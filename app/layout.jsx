import "./globals.css";

export const metadata = {
  title: "Digital Gurukul Nepal | Coding, AI & Future Skills for School Students",
  description:
    "Coding, web development, mobile app basics, AI basics and cyber safety for Class 4–10 students in Nepal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
