import "./globals.css";
export const metadata = {
  title: 'Furqan Ali — Full-Stack Developer & DevOps',
  description:
    'Computer Science student and Full-Stack Developer specializing in the MERN stack, Next.js, and DevOps. Building reliable, scalable software from frontend to infrastructure.',
  keywords: [
    'Full-Stack Developer',
    'MERN',
    'Next.js',
    'React',
    'DevOps',
    'Cloud',
    'Lahore',
    'Pakistan',
    'Furqan Ali',
  ],
  authors: [{ name: 'Furqan Ali', url: 'https://github.com/FurqanAlyy' }],
  openGraph: {
    type: 'website',
    title: 'Furqan Ali — Full-Stack Developer',
    description: 'Building reliable, scalable software — from frontend to infrastructure.',
    siteName: 'Furqan Ali Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Furqan Ali — Full-Stack Developer',
    description: 'Building reliable, scalable software — from frontend to infrastructure.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try { if (localStorage.getItem('theme') === 'light') document.documentElement.classList.remove('dark'); } catch {}" }}/>
      </head>
      <body>{children}</body>
    </html>
  );
}
