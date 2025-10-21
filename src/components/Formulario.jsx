import React, { useState } from "react";
import { v4 as uuid } from "uuid";

const Formulario = ({ dispatch }) => {
  //Agregamos un state pata almacenar los datos
  const [data, setData] = useState({
    nombre: "",
    numero: "",
    sexo: "",
    fechaNacimiento: null,
    edad: 0,
  });

  const [validaciones, setValidaciones] = useState({});

  //Destructuramos los datos
  const { nombre, numero, sexo, fechaNacimiento } = data;

  //Definimos la funcion para calcular la edad
  const calcularEdad = (fechaNacimiento) => {
    const hoy = new Date();
    const fechaNac = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();

    // Ajustar si aún no cumple años este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }
    return edad;
  };

  //Metodo para manejar el evento de onChange
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };
  //Definimos el objeto action para ADD
  const actionAdd = {
    type: "add",
    payload: {
      id: uuid(),
      nombre,
      numero,
      sexo,
      fechaNacimiento,
      edad: calcularEdad(fechaNacimiento),
    },
  };

  const validar = () => {
    let errores = {};

    if (!nombre.trim()) {
      errores.nombre = "El campo nombre es obligatorio";
    } else if (!/^[a-zA-Z\s]+$/.test(nombre)) {
      errores.nombre = "El campo nombre solo acepta letras y espacios";
    }
    if (!numero.trim()) {
      errores.numero = "El campo numero de telefono es obligatorio";
    } else if (!/^\d{10}$/.test(numero)) {
      errores.numero = "El campo numero de telefono debe tener 10 digitos";
    }
    if (!sexo) {
      errores.sexo = "Debes seleccionar una opcion";
    }
    if (!fechaNacimiento) {
      errores.fechaNacimiento = "El campo fecha de nacimiento es obligatorio";
    } else if (new Date(fechaNacimiento) > new Date()) {
      errores.fechaNacimiento =
        "La fecha de nacimiento no puede ser mayor a la fecha actual";
    }
    setValidaciones(errores);
    return Object.keys(errores).length === 0;
  };

  //Metodo para el evento de click de agregar
  const handleAdd = () => {
    if (!validar()) {
      return;
    }
    dispatch(actionAdd);
    setData({
      nombre: "",
      numero: "",
      sexo: "",
      edad: "",
      fechaNacimiento: "",
    });
  };

  return (
    <div className="container">
      <label htmlFor="" className="mx-1 d-grid gap-2">
        Nombre{""}
        <input
          type="text"
          onChange={handleChange}
          name="nombre"
          value={nombre}
          className="form-control"
          required
        />
        {validaciones.nombre && (
          <small className="text-danger">{validaciones.nombre}</small>
        )}
      </label>
      <label htmlFor="" className="mx-1 d-grid gap-2">
        Fecha Nacimiento{""}
        <input
          type="date"
          onChange={handleChange}
          name="fechaNacimiento"
          value={fechaNacimiento}
          className="form-control"
          required
        />
        {validaciones.fechaNacimiento && (
          <small className="text-danger">{validaciones.fechaNacimiento}</small>
        )}
      </label>
      <div className="flex items-center gap-6 mt-4">
        <label className="font-semibold text-gray-700">Sexo:</label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="sexo"
            value="Masculino"
            checked={sexo === "Masculino"}
            onChange={handleChange}
            required
          />
          Masculino
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="sexo"
            value="Femenino"
            checked={sexo === "Femenino"}
            onChange={handleChange}
            required
          />
          Femenino
        </label>
      </div>
      {validaciones.sexo && (
        <small className="text-danger">{validaciones.sexo}</small>
      )}
      <label htmlFor="" className="mx-1 d-grid gap-2">
        Numero{""}
        <input
          type="number"
          onChange={handleChange}
          name="numero"
          value={numero}
          className="form-control"
          required
        />
        {validaciones.numero && (
          <small className="text-danger">{validaciones.numero}</small>
        )}
      </label>
      <div className="mx-1 d-grid gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-primary mt-2"
        >
          Agregar
        </button>
      </div>
    </div>
  );
};

export default Formulario;
