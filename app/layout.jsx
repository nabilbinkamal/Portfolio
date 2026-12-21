import './globals.css';

export const metadata = {
  title: 'Nabil Bin Kamal — Developer',
  description: 'Nabil Bin Kamal is a developer with a background in UI/UX design. Explore his web projects and get in touch to build a website.',
};

export const viewport = {
  themeColor: '#10100f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
