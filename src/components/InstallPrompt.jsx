import { useEffect, useState } from "react";
import "./InstallPrompt.css";

// Capturé dès le chargement : l'événement peut arriver avant l'affichage de React
let installEvent = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvent = e;
  window.dispatchEvent(new Event("install-ready"));
});

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

const isInstalled = () =>
  window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

// iPhone / iPad : pas de bouton d'installation possible, on explique la manipulation
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

export default function InstallPrompt() {
  const [ready, setReady] = useState(() => Boolean(installEvent));
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const onReady = () => setReady(true);
    const onInstalled = () => setClosed(true);
    window.addEventListener("install-ready", onReady);
    window.addEventListener("appinstalled", onInstalled);
    if (installEvent) setReady(true);
    return () => {
      window.removeEventListener("install-ready", onReady);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const ios = isIos();
  if (closed || isInstalled() || (!ready && !ios)) return null;

  async function install() {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    setClosed(true);
  }

  return (
    <div className="install" role="dialog" aria-label="Installer l'application">
      <img src="/icon-192.png" alt="" width="44" height="44" />
      <div className="install__text">
        <strong>Installer l'application</strong>
        <span>
          {ios
            ? "Touchez Partager, puis « Sur l'écran d'accueil »."
            : "Gardez ce portfolio sur votre écran d'accueil."}
        </span>
      </div>
      {!ios && (
        <button type="button" className="install__ok" onClick={install}>
          Installer
        </button>
      )}
      <button type="button" className="install__close" onClick={() => setClosed(true)} aria-label="Fermer">
        ✕
      </button>
    </div>
  );
}
