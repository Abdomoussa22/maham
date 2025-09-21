import { MICRO_APPS, type MicroAppKey } from "../(shell)/m/_config";

export class MicroServiceManager {
  static getAppUrl(appKey: MicroAppKey, path = ""): string {
    const app = MICRO_APPS[appKey];
    if (!app) {
      throw new Error(`Microservice '${appKey}' not found in configuration`);
    }

    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${app.origin}${cleanPath}`;
  }

  static redirectToApp(appKey: MicroAppKey, path = "/"): void {
    const url = this.getAppUrl(appKey, path);
    window.location.href = url;
  }

  static async checkAppHealth(appKey: MicroAppKey): Promise<boolean> {
    try {
      const url = this.getAppUrl(appKey, "/api/health");
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
        signal: AbortSignal.timeout(5000) // 5 second timeout
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  static openAppInFrame(appKey: MicroAppKey, path = "/"): string {
    return this.getAppUrl(appKey, path);
  }
}