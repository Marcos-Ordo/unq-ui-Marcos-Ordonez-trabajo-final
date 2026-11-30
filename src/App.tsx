import { Bounce, ToastContainer } from 'react-toastify'
import './App.css'
import AreaJugable from './components/molecules/AreaJugable'
import JuegoProvider from './context/JuegoProvider'

function App() {

    return (
        <>
            <JuegoProvider>
                <AreaJugable />
            </JuegoProvider>
            <ToastContainer
                position="top-right"
                autoClose={1500}
                limit={3}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss={false}
                draggable={false}
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
        </>
    )
}

export default App
