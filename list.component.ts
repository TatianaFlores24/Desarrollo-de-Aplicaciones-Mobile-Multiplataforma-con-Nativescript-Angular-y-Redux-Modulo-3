
import { ApiService } from "./api.service";
import { store } from "./store";

const api = new ApiService();

export function search(q) {
  return api.getItems(q).then(data => data);
}

export function addFav(item) {
  store.dispatch({ type: "FAV", payload: item });
}
