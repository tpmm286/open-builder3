import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ConfirmationDialogHost } from "./components/ConfirmationDialogHost";
import { TooltipProvider } from "./components/ui/tooltip";
import { Toaster } from "./components/ui/sonner";
import { LocaleDirectionProvider } from "./components/LocaleDirectionProvider";
import "./index.css";

// Keep the app exactly as tall as the *visible* area, so the chat input and
// send button never fall under mobile browser bars or the on-screen keyboard.
function syncAppHeight() {
  const h = window.visualViewport?.height ?? window.innerHeight;
  document.documentElement.style.setProperty("--app-height", `${Math.round(h)}px`);
}
syncAppHeight();
window.addEventListener("resize", syncAppHeight);
window.addEventListener("orientationchange", syncAppHeight);
window.visualViewport?.addEventListener("resize", syncAppHeight);

async function bootstrap() {
  // Desktop loads and installs the proxy before React effects can make network
  // calls. Ordinary web builds avoid downloading native interception code.
  if ("__TAURI_INTERNALS__" in window) {
    const { installProxy } = await import("./lib/infra/proxy");
    installProxy();
  }

  const { startProjectArchiveLifecycle } =
    await import("./lib/project-archives/service");
  const stopProjectArchives = startProjectArchiveLifecycle();
  import.meta.hot?.dispose(stopProjectArchives);

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <LocaleDirectionProvider>
        <TooltipProvider>
          <ConfirmationDialogHost />
          <App />
          <Toaster />
        </TooltipProvider>
      </LocaleDirectionProvider>
    </StrictMode>,
  );
}

void bootstrap();
