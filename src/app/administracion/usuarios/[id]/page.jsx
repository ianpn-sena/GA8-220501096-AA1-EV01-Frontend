import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Link from 'next/link';

import UserForm from '@/components/UserForm';

/**
 * Define una página de visualización de detalles de usuarios individuales.
 * 
 * El usuario es presentado en modo de "solo lectura.""
 * 
 * @param params Parámetros de ruta. **debe** contener una propiedad numérica, "id"
 * @returns El JSX del componente página
 */
export default async function VerUsuarioPage({ params }) {
    // Se obtiene información de sesión.
    const cookieStore = await cookies();
    const token = cookieStore.get('SGPS_SESSION_TOKEN');
    const userId = cookieStore.get('SGPS_SESSION_USER');

    // Se obtiene el "id" de la ruta.
    const { id } = await params;

    // Si no se encontró una sesión válida, se redirige a la página de login.
    if (!token?.value || !userId?.value) {
        redirect("/login");
    }

	// Hace una solicitud al endpoint de obtención de un usuario específico, usando el ID disponible
	// Esta solicitud envía manualmente el token de sesión como una cookie.
	// No encontré una manera más sencilla de hacer esto sin recurrir a librerías de terceros.
	const response = await fetch(`${process.env.API_ROOT}/user/${id}`, {
		method: "GET",
		credentials: "include",
		headers: {
			Cookie: `SGPS_SESSION_TOKEN=${token?.value}; SGPS_SESSION_USER=${userId?.value}`
		}
	});

    // Redirige al listado de usuarios si la respuesta no fue exitosa; por ejemplo,
    // si el usuario "obtenido" nunca existió
    if (!response.ok) {
        redirect("/administracion/usuarios");
    }
    
    // Se convierte la respuesta en JSON.
	const data = await response.json();
  
    // Se toma el JSON anterior para rellenar y regresar el JSX de esta página. Usa UserForm.
    return (
        <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
            <h1 className="text-4xl font-extrabold mb-8">Información de Usuario</h1>
            <Link href="/administracion/usuarios" className="block bg-secondary text-background font-bold my-4 mb-8 p-4 text-xl">Volver</Link>
            <UserForm data={data} operation="read" />
        </main>
    );
};