"use client";

import Link from 'next/link';

import { useEffect, useState } from 'react';

import SearchBar from '@/components/Search';

/**
 * Define un componente tabla que muestra todos los usuarios registrados en el sistema,
 * con un campo de búsqueda que puede ser usado para filtrar las filas de la tabla.
 * 
 * @param users Arreglo de objetos con datos de usuarios
 * @returns El JSX del componente tabla de usuarios
 */
export default function UsersTable({ users }) {
    // Estado relacionado al filtrado de usuarios
    const [ filters, setFilters ]  = useState("");
    const [ filteredUsers, setFilteredUsers ] = useState(users);

    // Método ejecutado cada vez que "filters" cambia.
    // Filtra los usuarios disponibles dependiendo del valor de "filters"
    useEffect(() => {
        setFilteredUsers(users.filter((item) => {
            // Solo se tendrán en cuenta los usuarios cuyo "names" o "surname" contengan
            // la string "filters", sin importar las mayúsculas.
            // Si filters es "", entonces no se realiza ningún filtrado.
            if (!filters || filters.trim() == "") {
                return true;
            }

            const namesRegex = new RegExp(filters, "i");
            const surnameRegex = new RegExp(filters, "i");

            return namesRegex.test(item.names) || surnameRegex.test(item.surname);
        }));
    }, [filters]);

    // Se regresa el JSX del componente tabla dinámica
    return (
        <>
            <SearchBar onChangeHandler={setFilters} />

            <table className="border-separate border-spacing-1 my-4 sm:min-w-[400px] md:min-w-[600px] lg:min-w-[768px]">
                <thead>
                    <tr>
                        <th scope="col" className="text-left pb-8">Nombre(s)</th>
                        <th scope="col" className="px-8 pb-8">Apellido(s)</th>
                        <th scope="col" className="text-right pb-8">Acciones Rápidas</th>
                    </tr>
                </thead>
                <tbody>
                    { filteredUsers.map((user) => (
                        <tr key={user.id}>
                            <td className="text-left"><Link href={`/administracion/usuarios/${user.id}`} className="underline">{user.names}</Link></td>
                            <td><Link href={`/administracion/usuarios/${user.id}`} className="underline">{user.surname}</Link></td>
                            <td className="text-right"><Link href={`/administracion/usuarios/${user.id}/modificar`} className="underline">Modificar</Link>, <Link href={`/administracion/usuarios/${user.id}/eliminar`} className="underline">Eliminar</Link></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="my-4">
                { users.length == filteredUsers.length && (
                    <p>Mostrando {filteredUsers.length} usuario{filteredUsers.length != 1 ? "s" : ""}.</p>
                )}
                { users.length != filteredUsers.length && (
                    <p>Mostrando {filteredUsers.length} de {users.length} usuario{filteredUsers.length != 1 ? "s" : ""}.</p>
                )}
            </div>
        </>
    );
};