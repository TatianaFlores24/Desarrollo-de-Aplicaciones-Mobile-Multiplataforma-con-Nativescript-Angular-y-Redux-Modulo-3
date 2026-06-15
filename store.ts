
export const store = {
  state: { favorites: [], reading: [] },

  dispatch(action) {
    switch(action.type) {
      case "FAV":
        this.state.favorites.push(action.payload);
        break;

      case "READ":
        this.state.reading.push(action.payload);
        break;
    }
  }
};
