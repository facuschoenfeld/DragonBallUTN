const Tarjeta = ({item})=>{
    return(
        <div className="w-[260px] h-[460px] bg-white rounded-lg shadow-lg overflow-hidden 
        transform hover:scale-105 transition-transform duration-300 max-w-sm border-2">
            <h3 className="flex items-center justify-center font-extrabold">{item?.name}</h3>
            <div className="relative h-[360px] bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
                <img
                className="w-[200px] h-[360px] object-contain" 
                src={item?.image}/>
            </div>
            <div className="text-center font-semibold">
                <p>KI: {item?.ki}</p>
                <p>RAZA: {item?.race}</p>
            </div>
        </div>
    )

}

export default Tarjeta

//flex flex-col items-center w-[260px] h-[460px] border-2 rounded border-neutral-500