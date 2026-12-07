// components/RegistrarSW.tsx — registra el service worker
// (public/sw.js) en TODAS las páginas: se monta una sola vez
// en el layout (app/layout.tsx). Sin service worker, Chrome
// en Android nunca dispara beforeinstallprompt y el botón
// «Agregar a mi pantalla de inicio» de la portada no puede
// abrir el diálogo de instalación del teléfono (solo le
// quedan las instrucciones manuales). No dibuja nada.
"use client";

import { useEffect } from "react";

export default function RegistrarSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Si el registro falla (navegador viejo o sin
        // soporte), la página sigue funcionando igual;
        // solo no se ofrecerá instalarla como app.
      });
    }
  }, []);
  return null;
}
