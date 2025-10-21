import TablaContactos from "./TablaContactos";
import Formulario from "./Formulario";
import { contactosReducer } from "../reducers/ContactosReducer";
import { useEffect, useReducer, useState } from "react";

/*
const contactos = [
  {
    id: "c1",
    nombre: "Raul",
    numero: "4775691013",
  },
  {
    id: "c2",
    nombre: "Gerardo",
    numero: "4775692370",
  },
  {
    id: "c3",
    nombre: "Aaron",
    numero: "4775691013",
  },
  {
    id: "c4",
    nombre: "Juan",
    numero: "4775691013",
  },
  {
    id: "c5",
    nombre: "Hernan Rodriguez",
    numero: "4772447243",
  },
];
*/

const init = () => {
  const contactos = localStorage.getItem("contactos");
  return contactos ? JSON.parse(contactos) : [];
};

const Contactos = () => {
  //Definimos el objeto del reducer
  //const [state, dispatch] = useReducer(contactosReducer, contactos);
  const [state, dispatch] = useReducer(contactosReducer, [], init);

  //Estado para determinar si el formulario es visible o no
  const [formView, setFormView] = useState(false);

  useEffect(() => {
    //Actualizamos el local Storage
    localStorage.setItem("contactos", JSON.stringify(state));
  }, [state]);

  return (
    <div className="container mt-3">
      <button
        onClick={() => setFormView(!formView)}
        className="btn btn-success"
      >
        {!formView ? "+ Agregar Contacto" : "- Cerrar formulario"}
      </button>
      {formView && <Formulario dispatch={dispatch} />}
      <TablaContactos contactos={state} dispatch={dispatch} />
    </div>
  );
};

export default Contactos;
