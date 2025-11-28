import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import LoginContent from './PageContent';

/**
 * Componente del lado de servidor de la página de inicio de seesión.
 * 
 * Si el usuario actual ya estaba autenticado, entonces se redirige a "/",
 * de lo contrario, se muestra un formulario de inicio de sesión.
 * 
 * @returns Un redirect a "/" si el usuario ya estaba autenticado; de lo
 * contrario, se regresa el JSX del formulario de inicio de sesión.
 */
export default async function LoginPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get('SGPS_SESSION_TOKEN');

    // Se redirige a "/" si existe una sesión válida
    if (token?.value) {
        redirect("/");
    }

    return <LoginContent />
}