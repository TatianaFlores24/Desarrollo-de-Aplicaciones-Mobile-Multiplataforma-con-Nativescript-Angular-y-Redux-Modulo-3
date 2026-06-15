
import { store } from "./store";

export function readNow(item) {
  store.dispatch({ type: "READ", payload: item });
}
