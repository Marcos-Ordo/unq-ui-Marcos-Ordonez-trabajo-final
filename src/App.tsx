import { Bounce, ToastContainer } from 'react-toastify'
import './App.css'
import JuegoProvider from './context/JuegoProvider'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './components/pages/Home'
import JuegoPage from './components/pages/JuegoPage'
import Error404Page from './components/pages/Error404Page'
import LeaderboardPage from './components/pages/LeaderboardPage'
import Navbar from './components/atoms/Navbar'

function App() {

    return (
        <>
            <JuegoProvider>
                <BrowserRouter>
                    <Navbar />
                    <Routes>
                        <Route index element={<HomePage />} />
                        <Route path='juego' element={<JuegoPage />} />
                        <Route path='leaderboard' element={<LeaderboardPage />} />
                        <Route path='*' element={<Error404Page />} />
                    </Routes>
                </BrowserRouter>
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
