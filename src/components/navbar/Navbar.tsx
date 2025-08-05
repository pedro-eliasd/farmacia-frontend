import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
            			   bg-indigo-900 text-white'>
            
                <div className="container flex justify-between text-lg">
                    <Link to='/home' className="text-2xl font-bold">GenFarma</Link>

                    <div className='flex gap-4'>
                        Categorias
                        Cadastrar categoria
                    </div><object data="" type=""></object>
                </div>
            </div>
        </>
    )
}

export default Navbar