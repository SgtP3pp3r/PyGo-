import { NavLink, Outlet, useNavigate } from "react-router-dom";

const navBtnClass = ({ isActive }) =>
    `flex flex-1 flex-col items-center gap-1 border-0 bg-transparent py-3 text-xs font-semibold uppercase transition-colors ${
        isActive ? "text-[#ffeba7]" : "text-[#a1a1aa] hover:text-[#d9d9d9]"
    }`;

const logoutBtnClass =
    "rounded border-0 bg-[#ffeba7] px-[1.2em] py-[0.6em] text-[0.8em] font-bold uppercase text-[#5e6681] shadow-[0_8px_24px_0_rgb(255_235_167/20%)] transition-all duration-300 ease-in-out hover:bg-[#5e6681] hover:text-[#ffeba7] hover:shadow-[0_8px_24px_0_rgb(16_39_112/20%)]";

export default function AppLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#222]">
            <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-8 pb-24">
                <h1 className="text-[1.5em] font-medium text-[#d9d9d9]">PyGo!</h1>
                <Outlet />
                <button
                    type="button"
                    className={logoutBtnClass}
                    onClick={handleLogout}
                >
                    Cerrar sesión
                </button>
            </main>

            <footer className="fixed bottom-0 left-0 right-0 border-t border-[#3f3f46] bg-[#1f2029]">
                <nav className="mx-auto flex max-w-md">
                    <NavLink to="/home" className={navBtnClass} end>
                        <svg
                            className="h-5 w-5 fill-current"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.69Z" />
                            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
                        </svg>
                        Home
                    </NavLink>
                    <NavLink to="/profile" className={navBtnClass}>
                        <svg
                            className="h-5 w-5 fill-current"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                fillRule="evenodd"
                                d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                                clipRule="evenodd"
                            />
                        </svg>
                        Profile
                    </NavLink>
                </nav>
            </footer>
        </div>
    );
}
