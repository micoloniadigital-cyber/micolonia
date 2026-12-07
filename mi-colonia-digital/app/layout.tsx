// app/layout.tsx — marco de todas las páginas, IGUAL al
// demo: encabezado fijo con logo, buscador y carrito
// (components/Header), pie con las redes oficiales
// (components/Footer) y barra inferior en celular
// (components/MobileNav). La sesión se lee AQUÍ, en el
// servidor, en cada navegación: por eso el encabezado
// siempre muestra lo correcto («Panel admin»/«Mi panel» y
// «Salir» con sesión, «Iniciar sesión» sin ella) y la sesión
// persiste en todo el sitio, como en el demo. También monta
// el popup de login (LoginModalHost), que se abre desde el
// encabezado y la barra de celular, y el registrador del
// service worker (RegistrarSW), para que public/sw.js quede
// registrado en TODAS las páginas.
import type { Metadata, Viewport } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileNav from "../components/MobileNav";
import LoginModalHost from "../components/LoginModal";
import RegistrarSW from "../components/RegistrarSW";
import { leerSesion } from "../lib/sesion";
import { SITE_URL } from "../lib/plataforma";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi Colonia Digital — Todo lo que necesitas, cerca de ti",
  description:
    "Descubre los mejores negocios de tu colonia, consulta sus productos y compra directamente con ellos.",
  metadataBase: new URL(SITE_URL),
  // Icono en el teléfono: el manifiesto (public/manifest.webmanifest,
  // con los iconos PNG del logo oficial: 192 y 512 «any» y el
  // maskable de 512) y estos iconos hacen que el botón «Agregar
  // a mi pantalla de inicio» de la portada pueda crear el icono
  // como app en Android y en iPhone. El apple-touch-icon va en
  // PNG de 180×180 (iPhone no usa el webp para este icono).
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/logo.webp",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mi Colonia",
  },
};

export const viewport: Viewport = {
  themeColor: "#ea580c",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sesion = await leerSesion();
  return (
    <html lang="es">
      <body>
        <Header sesion={sesion} />
        {children}
        <Footer />
        <MobileNav sesion={sesion} />
        <LoginModalHost />
        <RegistrarSW />
      </body>
    </html>
  );
}
