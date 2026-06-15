
export class SettingsService {
  setUser(name: string) {
    localStorage.setItem("user", name);
  }

  getUser() {
    return localStorage.getItem("user") || "";
  }
}
