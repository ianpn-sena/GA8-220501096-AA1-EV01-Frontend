import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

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
export default async function RegistrarUsuarioPage() {
	// Se obtiene información de sesión.
	const cookieStore = await cookies();
	const token = cookieStore.get('SGPS_SESSION_TOKEN');
	const userId = cookieStore.get('SGPS_SESSION_USER');

	// Si no se encontró una sesión válida, se redirige a la página de login.
	if (!token?.value || !userId?.value) {
		redirect("/login");
	}
  
  return <>
    <h1 className="text-4xl font-extrabold mb-8">Registrar Usuario</h1>
    <UserForm operation="create" alertMessage="Usuario registrado exitosamente!" redirect={true} />
  </>;
};