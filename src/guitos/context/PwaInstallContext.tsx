import { useErrorContext } from "@guitos/context/ErrorContext";
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

const PwaInstallContext = createContext<(() => Promise<void>) | null>(null);

export function usePwaInstall() {
  return useContext(PwaInstallContext);
}

export function PwaInstallProvider({ children }: PropsWithChildren) {
  const { handleError } = useErrorContext();
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(
    () =>
      window.matchMedia(
        "(display-mode: standalone), (display-mode: window-controls-overlay)",
      ).matches,
  );
  const [installing, setInstalling] = useState(false);
  const installNavigator = navigator as Navigator & {
    install?: () => Promise<unknown>;
  };
  const supportsInstall = typeof installNavigator.install === "function";

  // Keep the prompt when the menu unmounts or the selected budget changes.
  useEffect(() => {
    function onBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    }

    function onAppInstalled() {
      setInstalled(true);
      setPrompt(null);
    }

    if (!supportsInstall) {
      window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    }
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, [supportsInstall]);

  async function install() {
    setInstalling(true);
    try {
      if (typeof installNavigator.install === "function") {
        await installNavigator.install();
        setInstalled(true);
      } else if (prompt) {
        // The browser allows only one call per event.
        setPrompt(null);
        const { outcome } = await prompt.prompt();
        if (outcome === "accepted") setInstalled(true);
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        handleError(
          new Error(
            "Could not install guitos. Try your browser's install menu.",
            { cause: error },
          ),
        );
      }
    } finally {
      setInstalling(false);
    }
  }

  return (
    <PwaInstallContext.Provider
      value={
        !installed && !installing && (supportsInstall || prompt)
          ? install
          : null
      }
    >
      {children}
    </PwaInstallContext.Provider>
  );
}
