"use client";

import Link from "next/link";

export default function EliminarUsuarioPageContent({ data }) {
    return (
        <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
            <h1 className="text-4xl font-extrabold mb-8">Eliminar Usuario</h1>
            <p className="mb-8">¿Está segurx que desea eliminar al usuario <strong>«{`${data.names} ${data.surname}`}</strong>»?</p>
            <p className="text-secondary mb-8"><strong>¡Esta acción es irreversible!</strong></p>
            
            <div className="flex items-center justify-center w-full sm:w-3/5 gap-8">
                <Link href="/administracion/usuarios" className="block bg-secondary text-background font-bold my-4 p-4 text-xl">Volver</Link>
                <Link href="/administracion/usuarios/registrar" className="block bg-secondary text-background font-bold my-4 p-4 text-xl">Registrar Usuario</Link>
            </div>
        </main>
    );
};