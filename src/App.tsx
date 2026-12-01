import { Bounce, ToastContainer } from 'react-toastify'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './components/pages/Home'
import Error404Page from './components/pages/Error404Page'
import LeaderboardPage from './components/pages/LeaderboardPage'
import Navbar from './components/atoms/Navbar'
import LeaderboardProvider from './context/LeaderboardProvider'
import JuegoRoutes from './routes/JuegoRoute'

function App() {

    return (
        <>
            <LeaderboardProvider>
                <BrowserRouter>
                    <Navbar />
                    <Routes>
                        <Route index element={<HomePage />} />
                        <Route path='juego' element={<JuegoRoutes />} />
                        <Route path='leaderboard' element={<LeaderboardPage />} />
                        <Route path='*' element={<Error404Page />} />
                    </Routes>
                </BrowserRouter>
            </LeaderboardProvider>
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
