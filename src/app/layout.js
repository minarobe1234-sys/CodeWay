export const metadata = {
  title: 'CodeWay',
  description: 'منصتك لتعلم البرمجة',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}