"use client";

import Image from "next/image";

import { useState } from "react";

/**
 * Componente sencillo que consiste de una barra de búsqueda: un campo de texto, y un
 * botón para enviar la consulta de búsqueda.
 * 
 * El método onChangeHandler será ejecutada cada vez que se envía el formulario,
 * o cada vez que cambia el valor del campo de búsqueda. Debe ser un método que acepta
 * un parámetro: el valor del campo de búsqueda.
 */
export default function SearchBar ({ onChangeHandler = (value) => {} }) {
  // El único estado manejado por este componente: el valor del campo de búsqueda
  const [ searchValue, setSearchValue ] = useState("");

  /**
   * Método ejecutado cuando se envía el formulario de búsqueda. Llama onChangeHandler
   * y le pasa el valor del campo de búsqueda.
   * 
   * @param event Evento emitido por el DOM al enviar el formulario 
   */
  const handleSubmitForm = (event) => {
    event.preventDefault();
    onChangeHandler(event.target.elements.search.value);
  };

  /**
   * Método ejecutado cuando cambia el valor del campo de búsqueda. Llama onChangeHandler
   * y le pasa el nuevo valor del campo de búsqueda.
   * 
   * @param event Evento emitido por el DOM al enviar el formulario 
   */
  const handleChange = (event) => {
    setSearchValue(event.target.value);
    onChangeHandler(event.target.value);
  };

  // Regresa el HTML de este componente, sistituyendo valores de estado local
  return (
    <form id="form_buscar" action="#" method="GET" className="border-solid border-1 py-1 px-2 my-8 flex items-center" onSubmit={handleSubmitForm}>
        <input type="search" className="" placeholder="Buscar" id="search" name="search" value={searchValue} onChange={handleChange} />
        <button form="form_buscar" type="submit" className="ml-2"><Image width={176} height={196} className="w-4 h-4 my-auto" src="/img/search.png" alt="Buscar" /></button>
    </form>
  );
}