import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Link from 'next/link';

import UserForm from '@/components/UserForm';

/**
 * Página de registro de nuevos usuarios.
 * 
 * Presenta un formulario que siempre iniciará en blanco, y debe ser llenado y enviado por
 * el usuario.
 *
 * Usa el componente UserForm.
 */
export default async function RegistrarUsuarioPage() {
	// Se obtiene información de sesión.
	const cookieStore = await cookies();
	const token = cookieStore.get('SGPS_SESSION_TOKEN');
	const userId = cookieStore.get('SGPS_SESSION_USER');

	// Si no se encontró una sesión válida, se redirige a la página de login.
	if (!token?.value || !userId?.value) {
		redirect("/login");
	}
  
	// Regresa el JSX del formulario de creación de usuarios. Usa e incluye UserForm.
	return (
		<main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
			<h1 className="text-4xl font-extrabold mb-8">Registrar Usuario</h1>
			<Link href="/administracion/usuarios" className="block bg-secondary text-background font-bold my-4 mb-8 p-4 text-xl">Volver</Link>
			<UserForm operation="create" alertMessage="¡Usuario registrado exitosamente!" redirect={true} />
		</main>
	);
};