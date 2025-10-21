export const contactosReducer = (state, action) => {
  //Toda accion tiene un tipo, para lo cual agregamos un switch-case para determinar que tipo de accion es
  switch (action.type) {
    case "add":
      return [...state, action.payload];
    case "delete":
      return state.filter((actual) => actual.id !== action.payload);
    case "update":
      return state.map((contacto) =>
        contacto.id === action.payload.id ? action.payload : contacto
      );
    default:
      return state;
  }
};
