import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Link from 'next/link';

import SearchBar from '@/components/Search';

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
	const data = (await response.json()).reverse().filter(i => i.id != userId.value);

  // Se define el JSX del componente.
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

          <SearchBar />
          
          <table className="border-separate border-spacing-1 my-4 sm:min-w-[400px] md:min-w-[600px] lg:min-w-[768px]">
            <thead>
              <tr>
                  <th scope="col" className="text-left pb-8">Nombre(s)</th>
                  <th scope="col" className="px-8 pb-8">Apellido(s)</th>
                  <th scope="col" className="text-right pb-8">Acciones Rápidas</th>
              </tr>
            </thead>
            <tbody>
              { data.map((user) => (
                <tr key={user.id}>
                  <td className="text-left"><Link href={`/administracion/usuarios/${user.id}`} className="underline">{user.names}</Link></td>
                  <td><Link href={`/administracion/usuarios/${user.id}`} className="underline">{user.surname}</Link></td>
                  <td className="text-right"><Link href={`/administracion/usuarios/${user.id}/modificar`} className="underline">Modificar</Link>, <Link href="#" className="underline">Eliminar</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="my-4">
            <p>Mostrando {data.length} usuario{data.length != 1 ? "s" : ""}.</p>
          </div>
        </>
      )}
    </main>
  );
};