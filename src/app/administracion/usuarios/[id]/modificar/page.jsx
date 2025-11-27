import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Link from 'next/link';

import UserForm from '@/components/UserForm';

/**
 * Página de vista y modificación de perfil del usuario actualmente autenticado.
 * 
 * La funcionalidad no está completamente implementada, y, actualmente consiste de
 * un formulario de solo lectura que es llenado con datos del usuario autenticado,
 * tomados del backend.
 * 
 * En caso de no existir una sesión vigente, se redirige el usuario a la página de
 * login.
 */
export default async function ModificarUsuarioPage({ params }) {
    // Se obtiene información de sesión.
    const cookieStore = await cookies();
    const token = cookieStore.get('SGPS_SESSION_TOKEN');
    const userId = cookieStore.get('SGPS_SESSION_USER');
    const { id } = await params;

    // Si no se encontró una sesión válida, se redirige a la página de login.
    if (!token?.value || !userId?.value) {
        redirect("/login");
    }

	// Hace una solicitud al endpoint de obtención de Usuarios, usando el ID de usuario de la sesión.
	// Esta solicitud envía manualmente el token de sesión como una cookie.
	// No encontré una manera más sencilla de hacer esto sin recurrir a librerías de terceros.
	const response = await fetch(`${process.env.API_ROOT}/user/${id}`, {
		method: "GET",
		credentials: "include",
		headers: {
			Cookie: `SGPS_SESSION_TOKEN=${token?.value}; SGPS_SESSION_USER=${userId?.value}`
		}
	});

    if (!response.ok) {
        redirect("/administracion/usuarios");
    }
    
	const data = await response.json();
  
    return (
        <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
            <h1 className="text-4xl font-extrabold mb-8">Información de Usuario</h1>
            <Link href="/administracion/usuarios" className="block bg-secondary text-background font-bold my-4 mb-8 p-4 text-xl">Volver</Link>
            <UserForm data={data} operation="update" alertMessage="¡Usuario modificado exitosamente!" redirect={true} />
        </main>
    );
};