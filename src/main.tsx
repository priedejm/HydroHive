import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// After the first page has loaded, quietly fetch the other public pages while
// the browser is idle, so switching tabs never waits on the network.
const warmRoutes = () => {
  const paths = [
    "/services",
    "/gallery",
    "/team",
    "/contact",
    "/service-areas",
    "/residential",
    "/commercial",
    "/dock",
    "/drone-cleaning",
  ];
  paths.forEach((to) => void router.preloadRoute({ to } as never).catch(() => {}));
};
const idle = (window as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
window.addEventListener("load", () => (idle ? idle(warmRoutes) : setTimeout(warmRoutes, 1500)));

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
