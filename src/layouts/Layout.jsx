import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Header from '../components/Header';

export default function Layout() {
    return(
        <div className="min-h-screen w-full bg-stone-900 text-stone-100">
            <Header />
            <main>
                <Outlet />
            </main>
            <Navbar />
        </div>
    )
}