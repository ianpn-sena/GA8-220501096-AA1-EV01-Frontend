import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Link from 'next/link';

import UsersTable from './UsersTable';

/**
 * Página que muestra todos los usuarios encontrados en el sistema, salvo por el usuario actual.
 * 
 * Los usuarios son presentados a manera de tabla, en donde existen enlaces para ver, modificar,
 * o eliminar usuarios individuales.
 * 
 * Adicionalmente, existe un enlace para la página de creación de nuevos usuarios.
 * 
 * @returns El JSX de la página de listado de usuarios.
 */
export default async function ViewUsers() {
	// Se obtiene información de sesión.
	const cookieStore = await cookies();
	const token = cookieStore.get('SGPS_SESSION_TOKEN');
	const userId = cookieStore.get('SGPS_SESSION_USER');

  // Si no existe una sesión, se redirige a la página de login.
  if (!token?.value) {
    redirect("/login");
  }

	// Hace una solicitud al endpoint de obtención de todos los Usuarios.
	// Esta solicitud envía manualmente el token de sesión como una cookie.
	// No encontré una manera más sencilla de hacer esto sin recurrir a librerías de terceros.
	const response = await fetch(`${process.env.API_ROOT}/user`, {
		method: "GET",
		credentials: "include",
		headers: {
			Cookie: `SGPS_SESSION_TOKEN=${token?.value}; SGPS_SESSION_USER=${userId?.value}`
		}
	});

  // Se obtiene el JSON de la respuesta, y posteriormente se invierte el orden de manera
  // que se muestren primero los usuarios creados más recientemente, y, posteriormente
  // a todo eso, el usuario actual es removido de los resultados.
	const data = (await response.json()).reverse().filter(i => i.id != userId.value);

  // Se define el JSX del componente dinámicamente
  return (
    <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
      <h1 className="text-4xl font-extrabold mb-8">Administrar Usuarios</h1>

      { data.length == 0 && (
        <>
          <p className="text-xl col-span-2 text-center">No se encontraron usuarios registrados en el sistema.</p>

          <Link href="/administracion/usuarios/registrar" className="block bg-secondary text-background font-bold my-8 p-4 text-xl">Registrar Usuario</Link>
        </>
      )}
      { data.length > 0 && (
        <>
          <Link href="/administracion/usuarios/registrar" className="block bg-secondary text-background font-bold my-4 p-4 text-xl">Registrar Usuario</Link>
          
          <UsersTable users={data} />
        </>
      )}
    </main>
  );
};