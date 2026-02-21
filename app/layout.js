import "./globals.css";

export const metadata = {
  title: "Fareezy's Tracker",
  description: "2,000-hour licensure session tracker"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
