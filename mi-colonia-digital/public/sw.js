// public/sw.js — service worker MÍNIMO de Mi Colonia
// Digital. No guarda nada en caché ni promete funcionar sin
// conexión: su trabajo es EXISTIR y quedar activo, porque
// Chrome en Android solo dispara el evento
// beforeinstallprompt (el que usa el botón «Agregar a mi
// pantalla de inicio» de la portada para abrir el diálogo de
// instalación del teléfono) cuando la página tiene un service
// worker registrado con un manejador fetch. Cada petición se
// pasa tal cual a la red: la página siempre muestra los datos
// frescos del servidor.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(fetch(event.request));
});
