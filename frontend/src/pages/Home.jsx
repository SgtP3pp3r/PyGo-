import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoredUser, updateUserProgress } from "../services/api";

const btnClass =
    "rounded border-0 bg-[#ffeba7] px-[1em] py-[0.5em] text-[0.75em] font-bold uppercase text-[#5e6681] shadow-[0_8px_24px_0_rgb(255_235_167_/_20%)] transition-all duration-300 ease-in-out hover:bg-[#5e6681] hover:text-[#ffeba7] hover:shadow-[0_8px_24px_0_rgb(16_39_112_/_20%)] disabled:cursor-not-allowed disabled:opacity-50";

export default function Home() {
    const navigate = useNavigate();
    const storedUser = getStoredUser();

    const [experience, setExperience] = useState(storedUser?.experience ?? 0);
    const [levelsCompleted, setLevelsCompleted] = useState(
        storedUser?.levels_completed ?? 0
    );
    const [saving, setSaving] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const addExperienceFour = () => {
        setExperience((prev) => prev + 4);
        // setLevelsCompleted((prev) => prev + 1);
    };

    const addExperienceOne = () => {
        setLevelsCompleted((prev) => prev + 1);
        // setExperience((prev) => prev + 1);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await updateUserProgress(experience, levelsCompleted);
            alert("Progreso guardado");
        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#222] px-4 py-8">
            <h1 className="text-[1.5em] font-medium text-[#d9d9d9]">
                PyGo!
            </h1>

            {storedUser ? (
                <>
                    <div className="flex w-full max-w-56 flex-col gap-3 rounded-2xl bg-[#27272a] p-4 shadow-lg">
                        <div className="relative h-32 w-full overflow-hidden rounded-sm bg-[#344f8e]">
                            <svg
                                className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 fill-[#d9d9d9]"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path d="M20 5H4V19L13.2923 9.70649C13.6828 9.31595 14.3159 9.31591 14.7065 9.70641L20 15.0104V5ZM2 3.9934C2 3.44476 2.45531 3 2.9918 3H21.0082C21.556 3 22 3.44495 22 3.9934V20.0066C22 20.5552 21.5447 21 21.0082 21H2.9918C2.44405 21 2 20.5551 2 20.0066V3.9934ZM8 11C6.89543 11 6 10.1046 6 9C6 7.89543 6.89543 7 8 7C9.10457 7 10 7.89543 10 9C10 10.1046 9.10457 11 8 11Z" />
                            </svg>
                        </div>
                        <p className="truncate text-base font-semibold capitalize text-[#d9d9d9]">
                            {storedUser.middle_name}, {storedUser.name}
                        </p>
                        <div className="text-xs text-[#a1a1aa]">
                            <p>@{storedUser.tag}</p>
                            <p className="mt-1">Experiencia: {experience}</p>
                            <p>Niveles completados: {levelsCompleted}</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">

                        
                        <button
                            type="button"
                            className={btnClass}
                            onClick={addExperienceFour}
                        >
                            +4 XP
                        </button>


                        <button
                            type="button"
                            className={btnClass}
                            onClick={addExperienceOne}
                        >
                            +1 LEVEL
                        </button>
                        <button
                            type="button"
                            className={btnClass}
                            disabled={saving}
                            onClick={handleSave}
                        >
                            {saving ? "Guardando…" : "Guardar"}
                        </button>
                    </div>
                </>
            ) : (
                <p className="text-center text-sm text-[#a1a1aa]">
                    Inicia sesión de nuevo para ver tu perfil.
                </p>
            )}

            <button
                type="button"
                className="rounded border-0 bg-[#ffeba7] px-[1.2em] py-[0.6em] text-[0.8em] font-bold uppercase text-[#5e6681] shadow-[0_8px_24px_0_rgb(255_235_167_/_20%)] transition-all duration-300 ease-in-out hover:bg-[#5e6681] hover:text-[#ffeba7] hover:shadow-[0_8px_24px_0_rgb(16_39_112_/_20%)]"
                onClick={handleLogout}
            >
                Cerrar sesión
            </button>
        </div>
    );
}
