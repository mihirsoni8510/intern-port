import { AuthProvider } from "@/components/authProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
      <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
        </head>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
