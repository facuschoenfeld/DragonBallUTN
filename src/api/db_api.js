export async function ObtenerTodosPersonajes() {

    const solicitud = await fetch(import.meta.env.VITE_URL)

    const {items} = await solicitud.json()

    return items ?? []
}
