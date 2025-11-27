"use client";

import Link from 'next/link';

import { useEffect, useState } from 'react';

import SearchBar from '@/components/Search';

export default function UsersTable({ users }) {
    const [ filters, setFilters ]  = useState("");
    const [ filteredUsers, setFilteredUsers ] = useState(users);

    useEffect(() => {
        setFilteredUsers(users.filter((item) => {
            if (!filters || filters.trim() == "") {
                return true;
            }

            const namesRegex = new RegExp(filters, "i");
            const surnameRegex = new RegExp(filters, "i");

            return namesRegex.test(item.names) || surnameRegex.test(item.surname);
        }));
    }, [filters]);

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