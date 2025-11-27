import { cookies } from 'next/headers'
import { redirect } from "next/navigation";

import RegistrarUsuarioPageContent from './PageContent';

// Define la página de registro de nuevos usuarios.
export default async function RegistrarUsuario() {
	// Se obtiene información de sesión.
	const cookieStore = await cookies();
	const token = cookieStore.get('SGPS_SESSION_TOKEN');
	const userId = cookieStore.get('SGPS_SESSION_USER');

  // Si no existe una sesión, se redirige a la página de login.
  if (!token?.value) {
    redirect("/login");
  }

  // Se renderiza la parte "componente cliente" de este componente servidor
  return <RegistrarUsuarioPageContent />
};