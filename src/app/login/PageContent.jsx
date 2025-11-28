"use client";

import { useRouter } from "next/navigation";

import { FormButton } from "@/components/Links";
import { FormButton as UnimplementedFormButton } from "@/components/Unimplemented"; 

/**
 * Componente del lado de cliente incorporado por el componente de lado de servidor
 * de la página de login. Define el formulario de inicio de sesión.
 * 
 * @returns El JSX del formulario de inicio de sesión. Puede que se realice una redirección
 * a "/" en lugar de regresar JSX.
 */
export default function LoginContent() {
    const router = useRouter();
    /**
     * Método ejecutado por handleSubmitForm() cuando el formulario ha emitido un evento de
     * envío, y solo si sus datos de entrada son válidos.
     * 
     * Envía los datos del formulario a la API para intentar iniciar una sesión.
     * 
     * @param form Referencia al formulario de inicio de sesión en el DOM 
     */
    const postForm = async (form) => {
        // Intenta hacer una solicitud de inicio de sesión por POST, aceptando cookies
        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                credentials: "include" // Importante para las cookies de inicio de sesión
            });

            if (response.status == 401) {
                // Muestra mensaje de error especializado para error 401 UNAUTHORIZED
                throw new Error("Combinación de email y contraseña incorrecta.");
            } else if (!response.ok) {
                // Emite mensaje de error genérico para todo estado HTTP distinto a 2XX
                throw new Error("Error en la solicitud.");
            }

            // Redirige a la raíz si todo salió bien.
            router.push("/");
        } catch (e) {
            // Muestra un mensaje de error en caso de haber encontrado errores.
            alert(`Error encontrado:\n\n${e.message}`);
        }
    };

    /**
     * Método ejecutado al enviar el formulario de inicio de sesión: primero valida los
     * datos de entrada, mostrando cualquier error presente; luego, si los datos de entrada
     * son válidos, se intenta enviar la información de inicio de sesión al servidor.
     * 
     * @param e El evento DOM emitido por el formulario 
     * @returns undefined
     */
    const handleSubmitForm = (e) => {
        // Previene el envío del formulario "stock" del navegador
        e.preventDefault();

        // Obtiene referencia al formulario del objeto de evento
        const form = e.currentTarget;

        // Se llama postForm si el formulario pasa las validaciones
        if (form.checkValidity()) {
            postForm(form);
            return;
        }

        // Si se encontraron errores anteriormente, entonces esto los muestra al usuario
        form.reportValidity();
    };

    // Regresa el JSX del formulario de inicio de sesión
    return (
        <main className="flex flex-col items-center bg-background text-primary text-center p-8 sm:min-h-[500px]">
            <h1 className="text-4xl font-extrabold mb-8">Inicio de Sesión</h1>
            
            <form method="POST" action={`${process.env.API_ROOT}/login`} className="flex flex-col items-center w-full" onSubmit={handleSubmitForm}>
                <div className="grid grid-cols-2 gap-4 my-4 items-center w-full">
                    <label htmlFor="email" className="text-right">Email</label>
                    <input type="email" id="email" name="email" placeholder="Email" className="border-solid border-1 p-1 w-full sm:w-3xs" required />
                    <label htmlFor="password" className="text-right">Contraseña</label>
                    <input type="password" id="password" name="password" placeholder="Contraseña" className="border-solid border-1 p-1 w-full sm:w-3xs" required />
                    <div className="flex justify-end"><FormButton type="submit" value="Ingresar" /></div>
                    <div><UnimplementedFormButton type="button" value="¿Olvidaste tu contraseña?" /></div>
                </div>
            </form>
        </main>
    );
}