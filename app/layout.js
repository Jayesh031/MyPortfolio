import "./globals.css";

export const metadata = {
  title: "Jayesh Ambekar's Portfolio",
  description: "Explore the portfolio of Jayesh Ambekar, a skilled Web Developer, and Data Scientist specializing in responsive web applications, UI/UX design, and modern technologies, as well as Data Science and Generative AI. Showcasing innovative projects and professional expertise in AI and data-driven solutions.",
};

<meta name="apple-mobile-web-app-title" content="Jayesh Ambekar's Portfolio" />

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
