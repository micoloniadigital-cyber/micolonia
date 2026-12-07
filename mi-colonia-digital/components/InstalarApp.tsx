// components/InstalarApp.tsx — botón «Agregar a mi
// pantalla de inicio» de la portada, igual que en el demo:
// crea un ICONO de Mi Colonia Digital en el teléfono del
// vecino, como una app. En Chrome/Android usa el evento
// beforeinstallprompt del navegador (el layout declara el
// manifiesto public/manifest.webmanifest con los iconos PNG
// del logo oficial —192, 512 y maskable—, el nombre y los
// colores, y registra el service worker public/sw.js con
// components/RegistrarSW: sin service worker Chrome nunca
// dispara beforeinstallprompt y el diálogo de instalación
// del sistema no se ofrece). En iPhone/Safari no
// existe ese evento: el botón abre las instrucciones paso a
// paso (Compartir → «Agregar a pantalla de inicio»). Si la
// página ya se abrió desde el icono instalado, lo dice en
// vez de mostrar el botón.
"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function InstalarApp() {
  const [deferred, setDeferred] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isIOS] = useState(
    () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent),
  );

  useEffect(() => {
    const nav = window.navigator as Navigator & { standalone?: boolean };
    if (window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true) {
      setInstalled(true);
      return;
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setJustInstalled(true);
      setShowHelp(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const handleClick = async () => {
    if (deferred) {
      try {
        await deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice.outcome === "accepted") setJustInstalled(true);
      } catch {
        setShowHelp(true);
      }
      setDeferred(null);
      return;
    }
    setShowHelp(true);
  };

  if (installed && !justInstalled) {
    return (
      <p className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2.5 text-sm font-bold text-green-800 ring-1 ring-green-200" role="status">
        ✓ Ya abriste la página desde el icono de tu pantalla de inicio
      </p>
    );
  }

  const iosSteps = (
    <ol className="list-decimal space-y-1.5 pl-5">
      <li>Abre esta página en <strong>Safari</strong> (si la abriste desde WhatsApp u otra app, toca «Abrir en Safari»).</li>
      <li>Toca el botón <strong>Compartir</strong>: el cuadrito con una flecha hacia arriba, abajo de la pantalla.</li>
      <li>Busca en la lista <strong>«Agregar a pantalla de inicio»</strong> y tócala.</li>
      <li>Toca <strong>«Agregar»</strong> arriba a la derecha. ¡Listo! El icono queda junto a tus demás apps.</li>
    </ol>
  );
  const androidSteps = (
    <ol className="list-decimal space-y-1.5 pl-5">
      <li>Abre esta página en <strong>Chrome</strong> (si la abriste desde WhatsApp u otra app, toca los tres puntos y «Abrir en Chrome»).</li>
      <li>Toca los <strong>tres puntos ⋮</strong> de arriba a la derecha.</li>
      <li>Toca <strong>«Instalar app»</strong> o <strong>«Agregar a pantalla de inicio»</strong>.</li>
      <li>Confirma con <strong>«Instalar»</strong>. ¡Listo! El icono queda junto a tus demás apps.</li>
    </ol>
  );

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Agregar Mi Colonia Digital a la pantalla de inicio de tu teléfono"
        className="inline-flex items-center gap-2.5 rounded-full bg-[var(--text)] px-5 py-3 font-display text-sm font-bold text-white shadow transition active:scale-95"
      >
        <span aria-hidden className="text-lg leading-none">📲</span>
        Agregar a mi pantalla de inicio
      </button>
      <p className="mt-2 text-xs text-[var(--dim)]">
        Crea un <strong>icono en tu teléfono</strong>, como una app: entras en un toque, sin buscar la página cada vez. No ocupa casi nada y no se descarga de ninguna tienda.
      </p>
      {justInstalled && (
        <p className="mt-2 rounded-2xl bg-green-50 p-3 text-sm font-semibold text-green-800 ring-1 ring-green-200" role="status">
          🎉 ¡Listo! Busca el icono de <strong>Mi Colonia Digital</strong> en tu pantalla de inicio: desde ahí entras directo.
        </p>
      )}
      {showHelp && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label="Cómo crear el icono en tu teléfono">
          <div className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-[var(--surface)] p-6 pb-safe shadow-xl sm:rounded-[28px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">Crea el icono en tu teléfono 📲</h2>
                <p className="mt-0.5 text-sm text-[var(--dim)]">Son 4 toques y queda como una app más, junto a tus demás iconos.</p>
              </div>
              <button type="button" onClick={() => setShowHelp(false)} aria-label="Cerrar instrucciones para crear el icono" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)]">✕</button>
            </div>
            <div className="mt-4 rounded-2xl bg-[var(--surface-alt)] p-4 text-sm leading-relaxed">
              <p className="mb-2 font-display font-bold">🍎 Si tu teléfono es iPhone</p>
              {iosSteps}
            </div>
            <div className="mt-3 rounded-2xl bg-[var(--surface-alt)] p-4 text-sm leading-relaxed">
              <p className="mb-2 font-display font-bold">🤖 Si tu teléfono es Android</p>
              {androidSteps}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
              {isIOS
                ? "Tu teléfono parece iPhone: sigue primero los pasos de arriba (🍎)."
                : "Tu teléfono parece Android: sigue primero los pasos de Android (🤖)."}{" "}
              El icono usa el logo de Mi Colonia Digital y abre la página directo, sin pasar por el navegador a buscarla.
            </p>
            <button type="button" onClick={() => setShowHelp(false)} className="mt-4 w-full rounded-full bg-[var(--accent)] py-3 font-display text-base font-bold text-white shadow">
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
