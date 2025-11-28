import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import EliminarUsuarioPageContent from './PageContent';

/**
 * Define el componente página, de lado de servidor, de eliminación de usuarios.
 * 
 * Muestra un pequeño diálogo de confirmación de eliminación de un usuario específico,
 * presentando las opciones "volver" y "eliminar usuario.""
 * 
 * @param params Parámetros de la ruta/URL. **debe** contener una propiedad "id"
 * @returns El JSX del componente página de eliminación de usuario
 */
export default async function EliminarUsuarioPage({ params }) {
    // Se obtiene información de sesión.
    const cookieStore = await cookies();
    const token = cookieStore.get('SGPS_SESSION_TOKEN');
    const userId = cookieStore.get('SGPS_SESSION_USER');
    const { id } = await params;

    // Si no se encontró una sesión válida, se redirige a la página de login.
    if (!token?.value || !userId?.value) {
        redirect("/login");
    }

	// Hace una solicitud al endpoint de obtención de un usuario, usando su ID.
	// Esta solicitud envía manualmente el token de sesión como una cookie.
	// No encontré una manera más sencilla de hacer esto sin recurrir a librerías de terceros.
	const response = await fetch(`${process.env.API_ROOT}/user/${id}`, {
		method: "GET",
		credentials: "include",
		headers: {
			Cookie: `SGPS_SESSION_TOKEN=${token?.value}; SGPS_SESSION_USER=${userId?.value}`
		}
	});

    // Si el código de estado de la respuesta no es 2XX, se redirige al listado de usuarios
    if (!response.ok) {
        redirect("/administracion/usuarios");
    }
    
    // Se convierte la respuesta en JSON, y, se incrustan estos datos en el componente
    // de lado de cliente responsable de presentar botones con elecciones/acciones relevantes.
	const data = await response.json();
  
    return <EliminarUsuarioPageContent data={data} />
};