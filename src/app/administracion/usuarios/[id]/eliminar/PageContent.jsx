"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Componente del lado del cliente para la página de eliminación de usuario individual.
 * 
 * Presenta un botpon para volver al listado de usuarios, y un botón para eliminar el usuario.
 * 
 * @param data Los datos del usuario que se desea eliminar.
 * @returns 
 */
export default function EliminarUsuarioPageContent({ data }) {
    // Router usado para redirigir a la página anterior, y a la página de listado de usuarios.
    const router = useRouter();

    /**
     * Método ejecutado al hacer click sobre el botón "eliminar usuario.""
     */
    const onDeleteClick = async () => {
        // Se intenta hacer una solicitud DELETE a la API, usando el ID del usuario.
        try {
            const response = await fetch(`${process.env.API_ROOT}/user/${data.id}`, {
                method: "DELETE",
                credentials: "include"
            });

            // Se lanza un error si el estado de la respuesta no es 2XX.
            if (!response.ok) {
                throw new Error("Error en la solicitud.");
            }

            // Si todo salió bien, se muestra una alerta y se redirige al listado de usuarios
            alert("¡Usuario eliminado exitosamente!");
            router.push("/administracion/usuarios");
        } catch (e) {
            // Si ocurrió un error, se le muestra el error al usuario
            alert(`Error encontrado:\n\n${e.message}`);
        }
    };

    // Se define y regresa el JSX del componente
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