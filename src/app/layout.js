import './globals.css';

export const metadata = {
  title: 'Dental Website',
  description: 'Modern dental clinic website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
