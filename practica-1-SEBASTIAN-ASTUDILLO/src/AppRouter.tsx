import { Navigate, Route, Routes } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import PrivateRoutes from './routes/PrivateRoutes';
import { Reto1 } from './pages/Reto1';
import { Reto2 } from './pages/Reto2';
import { Reto3 } from './pages/Reto3';


export default function AppRouter() {


    return (
        <Routes>


            <Route path='/' element={<Navigate to='/welcome' />} />
            <Route path='/welcome' element={<WelcomePage />} />

            {/* Rutas privadas */}
            <Route element={<PrivateRoutes />}>
                <Route path='/reto_1' element={<Reto1 />} />
                <Route path='/reto_2' element={<Reto2 />} />
                <Route path='/reto_3' element={<Reto3 />} />
            </Route>

        </Routes>
    )
}
