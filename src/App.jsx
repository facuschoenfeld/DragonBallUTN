import { useState, useEffect } from "react"
import Contenedor from "./components/contenedor"
import { ObtenerTodosPersonajes } from "./api/db_api"
import Tarjeta from "./components/tarjeta"

function App(){
  // States
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Effects
  useEffect(()=>{
    async function cargar(){
      setLoading(true)
      const i = await ObtenerTodosPersonajes()
      setItems(i)
      setLoading(false)
    }
    cargar()
  }, [])

  //Funciones

  const busquedaFiltrada = items.filter(items =>{
    if (searchTerm === '') return true

    return items.name.toLowerCase().includes(searchTerm.toLowerCase()) || items.race.toLowerCase().includes(searchTerm.toLowerCase())
  })

  if(loading){
    return <p>Cargando...</p>
  }

  return(
    <div className="min-h-screen bg-gray-950">
      <header className="text-center py-6 px-4">
        <h1 className="text-4xl font-bold text-white mb-4 tracking-wider drop-shadow-lg"> DRAGON BALL UTN</h1>
      </header>

      <div className="flex justify-center mb-6">
         <input 
        type="text"
        placeholder="Buscar por nombre o raza..."
        value={searchTerm}
        onChange={(e)=> setSearchTerm(e.target.value)}
        className="w-[500px] px-4 py-3 rounded-lg border-2 border-orange-400 focus:border-orange-500 focus:outline-none
        text-white font-medium"/>
      </div>

      <div className="text-center mt-2 text-white">
        <span>
          {searchTerm ? `${busquedaFiltrada.length} resultados para "${searchTerm}"` : `${items.length} personajes disponibles`}
        </span>
      </div>

      <Contenedor>
        {busquedaFiltrada.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 justify-items-center pt-[50px]">
            {
              busquedaFiltrada.map((item)=>{
                return(
                  <Tarjeta item={item} key={item?.id}/>
                )
              })
            }
          </div>
        ) : (
          <div className="text-center mt-8 text-white">
            <h3 className="text-xl font-bold mb-2">No encontrado</h3>
            <p className="mb-4">No se encontraron personajes que coincidan con "{searchTerm}"</p>
            <button onClick={()=> setSearchTerm('')}
            className="bg-orange-600 text-white px-4 py-2 rounded cursor-pointer">Mostrar todos</button>
          </div>
        )}
      </Contenedor>
    </div>
  )
}

export default App