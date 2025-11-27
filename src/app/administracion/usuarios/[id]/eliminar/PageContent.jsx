"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function EliminarUsuarioPageContent({ data }) {
    const router = useRouter();

    const onDeleteClick = async () => {
        try {
            const response = await fetch(`${process.env.API_ROOT}/user/${data.id}`, {
                method: "DELETE",
                credentials: "include"
            });

            if (!response.ok) {
                throw new Error("Error en la solicitud.");
            }

            alert("¡Usuario eliminado exitosamente!");

            router.push("/administracion/usuarios");
        } catch (e) {
            alert(`Error encontrado:\n\n${e.message}`);
        }
    };

    return (
        <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
            <h1 className="text-4xl font-extrabold mb-8">Eliminar Usuario</h1>
            <p className="mb-8">¿Está segurx que desea eliminar al usuario <strong>«{`${data.names} ${data.surname}`}</strong>»?</p>
            <p className="text-secondary mb-8"><strong>¡Esta acción es irreversible!</strong></p>
            
            <div className="flex items-center justify-center w-full sm:w-3/5 gap-8">
                <Link href="/administracion/usuarios" className="block bg-secondary text-background font-bold my-4 p-4 text-xl">Volver</Link>
                <button onClick={onDeleteClick} className="block bg-secondary text-background font-bold my-4 p-4 text-xl">Eliminar Usuario</button>
            </div>
        </main>
    );
};