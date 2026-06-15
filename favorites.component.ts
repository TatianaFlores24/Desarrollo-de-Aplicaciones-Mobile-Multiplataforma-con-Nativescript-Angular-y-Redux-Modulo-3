
import { store } from "./store";

export function getFavorites() {
  return store.state.favorites;
}
