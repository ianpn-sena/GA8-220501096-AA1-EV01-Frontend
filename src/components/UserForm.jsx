"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Define el componente formulario que puede presentar información de usuarios en modo solo lectura,
 * que permite crear nuevos usuarios, y que puede actualizar usuarios existentes.
 * 
 * @param data Datos de un usuario individual a mostrar
 * @param operation Modo de operación del formulario. Puede ser "create", "read", "update", y "delete", aunque "delete" no está implementado
 * @param alertMessage Mensaje a mostrar si la operación es exitosa, y solo si no es null
 * @param redirect Si este parámetro es true, entonces al realizaar una operación exitosa, se redirige al listado de usuarios 
 * @returns Componente React del formulario
 */
export default function UserForm({ data = {}, operation = "read", alertMessage = null, redirect = false }) {  
    // Router usado para redirección a otras páginas  
    const router = useRouter();

    // Propiedades de estado usados para gestionar los valores de los elementos del formulario
    const [names, setNames] = useState(data?.names || "");
    const [surname, setSurname] = useState(data?.surname || "");
    const [documentTypeId, setDocumentTypeId] = useState(data?.document?.documentType?.id || "");
    const [documentNumber, setDocumentNumber] = useState(data?.document?.number || "");
    const [email, setEmail] = useState(data?.email || "");
    const [password, setPassword] = useState("");
    const [countryId, setCountryId] = useState(data?.contact?.country?.id || "");
    const [departmentId, setDepartmentId] = useState(data?.contact?.department?.id || "");
    const [cityId, setCityId] = useState(data?.contact?.city?.id || "");
    const [phoneNumber, setPhoneNumber] = useState(data?.contact?.phoneNumbers?.reverse()?.[0]?.number || "");
    const [address1, setAddress1] = useState(data?.contact?.address1 || "");
    const [address2, setAddress2] = useState(data?.contact?.address2 || "");
    const [zipCode, setZipCode] = useState(data?.contact?.zipCode || "");

    // Mapa de modo de operación a textos de botón de acción principal
    const operationLabels = {
        "create": "Registrar Usuario",
        "read": "Leer", // No usado.
        "update": "Actualizar Usuario",
        "delete": "Eliminar Usuario"
    };

    // Mapa de modo de operación a método HTTP a usar
    const operationMethods = {
        "create": "POST",
        "read": null, // No usado
        "update": "PUT",
        "delete": "DELETE"
    };

    /**
     * Realiza una solicitud al backend para crear o actualizar datos.
     * 
     * Este método solo es ejecutado si el formulario ha sido diligenciado exitosamente, sin errores,
     * y solo si el modo de operación no es "read", ni una string en blanco o null.
     * 
     * Si alertMessage es true, entonces al realizar una acción exitosamente, se muestra un alert()
     * con el mensje especificado en el parámetro.
     * 
     * Si redirect es true, entonces se redirige al listado de usuarios automáticamente al realizar
     * una operación exitosamente.
     * 
     * @param {*} formData Un objeto JSON que se conforma a las especeificaciones de entrada de la API
     * @param {*} url URL al endpoint de la API al cual se enviarán los datos de usuario del formulario
     * @returns undefined
     */
    const postForm = async (formData, url) => {
        // No se hace nada si la operación es "read"
        if (!operation || operation === "read") {
            return;
        }

        // Se otiene el método HTTP a usar del mapa de operaciones soportadas
        const method = operationMethods[operation];

        // Se intenta hacer una solicitud a la API
        try {
            // Importante mencionar que aquí se están enviendo los datos de la cookie de sesión manualmente
            const response = await fetch(url, {
                method: method,
                body: JSON.stringify(formData),
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                }
            });

            // Si se regresó un estado distinto a 200 OK, se levanta un error.
            if (!response.ok) {
                throw new Error('Error de servidor.');
            }

            // Se muestra un mensaje de alerta (éxito) si la operación fue exitosa, y si el mensaje fue especifiado
            if (alertMessage) {
                alert(alertMessage);
            }

            // Se redirige al listado de usuarios si redirect es true
            if (redirect) {
                router.push("/administracion/usuarios");
            }
        } catch (err) {
            // Si se levantó un error, se le muestra el error al usuario en una alerta
            if (err instanceof Error) {
                console.error(err);
                alert("Error encontrado:\n\n" + err.message);
            }
        }
    };

    /**
     * Handler de onSubmit del formulario de este componente. Valida y transforma los datos del formulario, con
     * el objetivo de llamar postForm().
     * 
     * @param event Evento DOM de onSubmit 
     * @returns undefined
     */
    const submitForm = (event) => {
        // Previene el manejo de evento por defecto del DOM; previene que se envíe el formulario
        // de la manera por defecto del navegador.
        event.preventDefault();

        // Se obtiene referencia al formulario del objeto evento.
        const form = event.target;

        // Lo siguiente se ejecuta solo si el formulario pasa sus validaciones y si la operación no es "read"
        if (form.checkValidity() && operation && operation !== "read") {
            // Se crea un objeto que se conforma a las especificaciones de la API,
            // transformando y normalizando un poco los datos del formulario
            const formData = {
                names: names.trim(),
                surname: surname.trim(),
                document_type_id: (typeof documentTypeId === "number") ? documentTypeId : parseInt(documentTypeId),
                document_number: documentNumber.trim(),
                email: email.trim(),
                password: password.trim(),
                country_id: (typeof countryId === "number") ? countryId : parseInt(countryId),
                department_id: (typeof departmentId === "number") ? departmentId : parseInt(departmentId),
                city_id: (typeof cityId === "number") ? cityId : parseInt(cityId),
                phone_number: phoneNumber.trim(),
                address_1: address1.trim(),
                address_2: address2 ? address2.trim() : null,
                zip_code: (typeof zipCode === "number") ? zipCode : (zipCode.trim() ? parseInt(zipCode) : null)
            };

            // Actualiza el estado local del formulario con los datos recién-normalizados
            setNames(formData["names"]);
            setSurname(formData["surname"]);
            setDocumentTypeId(formData["document_type_id"]);
            setDocumentNumber(formData["document_number"]);
            setEmail(formData["email"]);
            setPassword(formData["password"]);
            setCountryId(formData["country_id"]);
            setDepartmentId(formData["department_id"]);
            setCityId(formData["city_id"]);
            setPhoneNumber(formData["phone_number"]);
            setAddress1(formData["address_1"]);
            setAddress2(formData["address_2"] || "");
            setZipCode(formData["zip_code"] || "");

            // Envía los datos anteriores al backend
            postForm(formData, form.action);

            return; // Terminamos
        }

        // Muestra errores de validación encontrados al usuario, usando funcionalidad por defecto de HTML5
        // Los mensajes mostrados en pantalla dependen del navegador del usuario, y de su lenguaje.
        form.reportValidity();
    };

    /**
     * Vacía todos los campos del formulario.
     * 
     * @param event Evento DOM emitido al hacer click en el boton "reset" 
     */
    const resetForm = (event) => {
        event.preventDefault();

        // Pone en blanco el estado local, y, con esto, los campos del formulario
        setNames("");
        setSurname("");
        setDocumentTypeId("");
        setDocumentNumber("");
        setEmail("");
        setPassword("");
        setCountryId("");
        setDepartmentId("");
        setCityId("");
        setPhoneNumber("");
        setAddress1("");
        setAddress2("");
        setZipCode("");
    };
    
    // Se regresa el HTML de este componente, sustituyendo los valores del estado local
    return (
        <form id="user_form" action={`${process.env.API_ROOT}/user${data?.id ? `/${data.id}` : ""}`} method="POST" className="flex flex-col items-center w-full" onSubmit={submitForm}>
            <div className="grid grid-cols-2 gap-4 my-4 items-center w-full">
                <label htmlFor="names" className="text-right">Nombre(s)</label>
                <input type="text" id="names" name="names" placeholder="Nombre(s)" value={names} onChange={(e) => setNames(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"} />
                <label htmlFor="surname" className="text-right">Apellido(s)</label>
                <input type="text" id="surname" name="surname" placeholder="Apellidos" value={surname} onChange={(e) => setSurname(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"} />
                <label htmlFor="document_type_id" className="text-right">Tipo de Documento</label>
                <select id="document_type_id" name="document_type_id" value={documentTypeId} onChange={(e) => setDocumentTypeId(e.target.value)} className="border-solid border-1 p-1.5 w-full sm:w-3xs" required disabled={operation === "read"}>
                    <option value="">Seleccione una opción</option>
                    <option value="1">Cédula de Ciudadanía</option>
                    <option value="2">Cédula de Extranjería</option>
                    <option value="3">Pasaporte</option>
                    <option value="4">Permiso Especial de Permanencia</option>
                </select>
                <label htmlFor="document_number" className="text-right">Número de Documento</label>
                <input type="text" id="document_number" name="document_number" placeholder="Número de Documento" value={documentNumber} onChange={(e) => setDocumentNumber(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"} />
                <label htmlFor="email" className="text-right">Email</label>
                <input type="email" id="email" name="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"} />
                <label htmlFor="password" className="text-right">Contraseña</label>
                <input type="password" id="password" name="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"} />
                <label htmlFor="country_id" className="text-right">País</label>
                <select id="country_id" name="country_id" value={countryId} onChange={(e) => setCountryId(e.target.value)} className="border-solid border-1 p-1.5 w-full sm:w-3xs" required disabled={operation === "read"}>
                    <option value="">Seleccione una opción</option>
                    <option value="1">Colombia</option>
                </select>
                <label htmlFor="department_id" className="text-right">Departamento</label>
                <select id="department_id" name="department_id" value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} className="border-solid border-1 p-1.5 w-full sm:w-3xs" required disabled={operation === "read"}>
                    <option value="">Seleccione una opción</option>
                    <option value="1">Cundinamarca</option>
                    <option value="2">Antioquia</option>
                    <option value="3">Valle del Cauca</option>
                    <option value="4">Bolívar</option>
                    <option value="5">Atlántico</option>
                </select>
                <label htmlFor="city_id" className="text-right">Ciudad</label>
                <select id="city_id" name="city_id" value={cityId} onChange={(e) => setCityId(e.target.value)} className="border-solid border-1 p-1.5 w-full sm:w-3xs" required disabled={operation === "read"}>
                    <option value="">Seleccione una opción</option>
                    <option value="1">Bogotá</option>
                    <option value="2">Medellín</option>
                    <option value="3">Cali</option>
                    <option value="4">Cartagena</option>
                    <option value="5">Bogotá</option>
                </select>
                <label htmlFor="phone_number" className="text-right">Número de Teléfono</label>
                <input type="tel" id="phone_number" name="phone_number" placeholder="Número de Teléfono" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"}/>
                <label htmlFor="address_1" className="text-right">Dirección (primera línea)</label>
                <input type="text" id="address_1" name="address_1" placeholder="Dirección (primera línea)" value={address1} onChange={(e) => setAddress1(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" required disabled={operation === "read"}/>
                <label htmlFor="address_2" className="text-right">Dirección (segunda línea)</label>
                <input type="text" id="address_2" name="address_2" placeholder="Dirección (segunda línea)" value={address2} onChange={(e) => setAddress2(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" disabled={operation === "read"}/>
                <label htmlFor="zip_code" className="text-right">Código ZIP</label>
                <input type="text" id="zip_code" name="zip_code" placeholder="Código ZIP" value={zipCode} onChange={(e) => setZipCode(e.target.value)} className="border-solid border-1 p-1 w-full sm:w-3xs" disabled={operation === "read"}/>
            </div>
            { operation != "" && operation !== "read" && (
                <div className="flex items-center justify-around w-full sm:w-3/5">
                    <input type="reset" value="Vaciar Datos" className="block bg-secondary text-background font-bold my-4 p-4 text-xl" onClick={resetForm} />
                    <input type="submit" value={operationLabels[operation]} className="block bg-secondary text-background font-bold my-4 p-4 text-xl" />
                </div>
            )}
        </form>
    );
};