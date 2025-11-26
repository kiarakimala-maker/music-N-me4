import './globals.css';
export const metadata = { title: 'Music-n-Me' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{padding:16, borderBottom:'1px solid #eee'}}>Music-n-Me — starter</header>
        <main style={{padding:16}}>{children}</main>
      </body>
    </html>
  );
}
