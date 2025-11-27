import { cookies } from 'next/headers';
import { redirect } from "next/navigation";

import Usuario from "./Usuario";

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
	const data = (await response.json()).reverse();

  // Se define el JSX del componente.
  return (
    <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
      <h1 className="text-4xl font-extrabold mb-8">Usuarios Registrados</h1>

      <div className="flex flex-col items-center w-full">
        <div className="grid grid-cols-2 gap-4 my-4 items-center w-full">
          { data.length == 0 && (
            <p className="text-xl col-span-2 text-center">No se encontraron usuarios registrados en el sistema.</p>
          )}
          { data.length > 0 && (
            data.map(u => <Usuario key={u.id} data={u} />)
          )}
      </div>
    </div>
    </main>
  );
};