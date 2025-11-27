"use client";

// Define un componente que muestra información de un usuario individual
export default function Usuario({ data }) {
    // Regresa el HTML de este componente. Usa datos del parámetro "data".
    return (
        <>
            <h2 className="col-span-2 text-2xl font-extrabold mb-4">Usuario #{data.id}:</h2>

            <p className="text-right"><strong>Nombre(s):</strong></p>
            <p className="text-start">{data.names}</p>

            <p className="text-right"><strong>Apellido(s):</strong></p>
            <p className="text-start">{data.surname}</p>

            <p className="text-right"><strong>Tipo de documento:</strong></p>
            <p className="text-start">{data.document.documentType.name}</p>

            <p className="text-right"><strong>Número de documento:</strong></p>
            <p className="text-start">{data.document.number}</p>

            <p className="text-right"><strong>Email:</strong></p>
            <p className="text-start">{data.email}</p>

            <p className="text-right"><strong>País:</strong></p>
            <p className="text-start">{data.contact.country.name}</p>

            <p className="text-right"><strong>Departamento:</strong></p>
            <p className="text-start">{data.contact.department.name}</p>

            <p className="text-right"><strong>Ciudad:</strong></p>
            <p className="text-start">{data.contact.city.name}</p>

            <p className="text-right"><strong>Número de Teléfono:</strong></p>
            <p className="text-start">{data.contact.phoneNumbers?.[0].number || ""}</p>

            <p className="text-right"><strong>Dirección (primera línea):</strong></p>
            <p className="text-start">{data.contact.address1}</p>

            <p className="text-right"><strong>Dirección (segunda línea):</strong></p>
            <p className="text-start">{data.contact.address2}</p>

            <div className="col-span-2 mb-4"></div>
        </>
    );
};