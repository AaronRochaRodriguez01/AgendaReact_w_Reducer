import React, { useState } from "react";
import imagenContacto from "../img/avatar.png";

const TablaContactos = ({ contactos = [], dispatch }) => {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [editarContacto, setEditarContacto] = useState({
    id: "",
    nombre: "",
    numero: "",
    sexo: "",
    edad: "",
  });

  //definir una funcion
  const handleDelete = (id) => {
    //Definimos el objeto action para el delete
    const deleteAction = {
      type: "delete",
      payload: id,
    };
    dispatch(deleteAction);
  };

  const handleEdit = (contactos) => {
    setEditarContacto(contactos);
    setMostrarModal(true);
  };

  const handleCloseModal = () => {
    setMostrarModal(false);
  };

  const handleSave = () => {
    const updateAction = {
      type: "update",
      payload: editarContacto,
    };
    dispatch(updateAction);
    setMostrarModal(false);
  };

  const handleChange = (e) => {
    setEditarContacto({
      ...editarContacto,
      [e.target.name]: e.target.value,
    });
  };

  const limpiarCampos = () => {
    setEditarContacto({
      nombre: "",
      numero: "",
      sexo: "",
      edad: "",
    });
  };
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th>ID</th>
            <th>Nombre</th>
            <th>Sexo</th>
            <th>Edad</th>
            <th>Numero</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {contactos.map((contacto) => {
            const finalId = contacto.id.split("-")[0];
            return (
              <tr key={contacto.id}>
                <td>
                  <img src={imagenContacto} alt="imagenContacto" />
                </td>
                <td>{finalId}</td>
                <td>{contacto.nombre}</td>
                <td>{contacto.sexo}</td>
                <td>{contacto.edad}</td>
                <td>{contacto.numero}</td>
                <td>
                  <button
                    onClick={() => handleDelete(contacto.id)}
                    className="btn btn-danger"
                  >
                    Eliminar
                  </button>
                  <button
                    className="btn btn-warning mx-2"
                    onClick={() => handleEdit(contacto)}
                  >
                    Editar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {mostrarModal && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          role="dialog"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header bg-warning">
                <h5 className="modal-title">Editar Contacto</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body">
                <label className="form-label">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={editarContacto.nombre}
                  onChange={handleChange}
                  className="form-control mb-2"
                />

                <label className="form-label">Sexo</label>
                <select
                  name="sexo"
                  value={editarContacto.sexo}
                  onChange={handleChange}
                  className="form-select mb-2"
                >
                  <option value="">Selecciona</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>

                <label className="form-label">Edad</label>
                <input
                  type="number"
                  name="edad"
                  value={editarContacto.edad}
                  onChange={handleChange}
                  className="form-control mb-2"
                />
                <label className="form-label">Número</label>
                <input
                  type="text"
                  name="numero"
                  value={editarContacto.numero}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                >
                  Guardar cambios
                </button>
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={limpiarCampos}
                >
                  Limpiar campos
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TablaContactos;
