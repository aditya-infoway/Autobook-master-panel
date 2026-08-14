import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.autobook.master",
  appName: "AutoBook Master",
  webDir: "dist",

  server: {
    androidScheme: "http",
    cleartext: true,
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 1000,
      launchAutoHide: true,
      launchFadeOutDuration: 200,
      backgroundColor: "#FFFFFF",
      showSpinner: false,
    },
  },
};

export default config;