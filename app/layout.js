export const metadata = { title: "larp city" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ color: "black", backgroundColor: "white" }}>
        {children}
      </body>
    </html>
  );
}
