import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import UserForm from '@/components/UserForm';

/**
 * Página que permite la visualización y modificación de datos del usuario actualmente autenticado.
 * 
 * @returns El JSX de la página
 */
export default async function PerfilPage() {
	// Se obtiene información de sesión.
	const cookieStore = await cookies();
	const token = cookieStore.get('SGPS_SESSION_TOKEN');
	const userId = cookieStore.get('SGPS_SESSION_USER');

	// Si no se encontró una sesión válida, se redirige a la página de login.
	if (!token?.value || !userId?.value) {
		redirect("/login");
	}

	// Hace una solicitud al endpoint de obtención de un usuario individual, usando el ID del usuario autenticado.
	// Esta solicitud envía manualmente el token de sesión como una cookie.
	// No encontré una manera más sencilla de hacer esto sin recurrir a librerías de terceros.
	const response = await fetch(`${process.env.API_ROOT}/user/${userId?.value}`, {
		method: "GET",
		credentials: "include",
		headers: {
			Cookie: `SGPS_SESSION_TOKEN=${token?.value}; SGPS_SESSION_USER=${userId?.value}`
		}
	});

	// Se convierte en JSON la respuesta recibida.
	const data = await response.json();
  
  // Regresa el JSX principal de esta página. Usa UserForm.
  return (
	<main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
		<h1 className="text-4xl font-extrabold mb-8">Actualizar Perfil</h1>
		<UserForm data={data} operation="update" alertMessage="¡Usuario actualizado exitosamente!" />
	</main>
  );
};