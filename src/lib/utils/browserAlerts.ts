const preferenceKey = "sentinel-browser-alerts";

export const browserAlerts = {
  enabled() {
    try {
      return typeof Notification !== "undefined" &&
        Notification.permission === "granted" && localStorage.getItem(preferenceKey) === "enabled";
    } catch {
      return false;
    }
  },

  async setEnabled(enabled: boolean) {
    if (!enabled) {
      localStorage.removeItem(preferenceKey);
      return false;
    }
    if (typeof Notification === "undefined" || await Notification.requestPermission() !== "granted") return false;
    localStorage.setItem(preferenceKey, "enabled");
    return true;
  },

  notify(message: string) {
    try {
      if (this.enabled()) new Notification("Sentinel alert", { body: message });
    } catch {
      // In-app alert delivery still works when desktop notifications are unavailable.
    }
  },
};
