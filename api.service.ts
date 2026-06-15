
export class ApiService {
  baseUrl = "https://TU_NGROK_URL/items";

  getItems(q: string) {
    return fetch(`${this.baseUrl}?q=${q}`)
      .then(r => r.json());
  }
}
