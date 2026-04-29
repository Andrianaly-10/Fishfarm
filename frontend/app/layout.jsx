import "./globals.css";
import ClientLayout from "../components/ClientLayout";

export const metadata = {
  title: "SmartFish - Gestion piscicole",
  description: "Application de gestion pour élevage de poissons",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="antialiased bg-white text-gray-900">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}