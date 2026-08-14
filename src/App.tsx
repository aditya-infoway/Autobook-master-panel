import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { RouterProvider } from "react-router";

// Local Imports
import { AuthProvider } from "@/app/contexts/auth/Provider";
import { BreakpointProvider } from "@/app/contexts/breakpoint/Provider";
import { LocaleProvider } from "@/app/contexts/locale/Provider";
import { SidebarProvider } from "@/app/contexts/sidebar/Provider";
import { ThemeProvider } from "@/app/contexts/theme/Provider";
import router from "./app/router/router";
import splashImage from "@/assets/splash.jpg";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const isNativeApp = Capacitor.isNativePlatform();
  const [showSplash, setShowSplash] = useState(isNativeApp);

  useEffect(() => {
    if (!isNativeApp) {
      setShowSplash(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isNativeApp]);

  if (isNativeApp && showSplash) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        <img
          src={splashImage}
          alt="AutoBook Master"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    );
  }

  return (
    <AuthProvider>
      <ThemeProvider>
        <LocaleProvider>
          <BreakpointProvider>
            <SidebarProvider>
              <RouterProvider router={router} />
            </SidebarProvider>
          </BreakpointProvider>
        </LocaleProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;