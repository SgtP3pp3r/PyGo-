import { useState } from "react";
import { getStoredUser, updateUserProgress } from "../services/api";

const btnClass =
    "rounded border-0 bg-[#ffeba7] px-[1em] py-[0.5em] text-[0.75em] font-bold uppercase text-[#5e6681] shadow-[0_8px_24px_0_rgb(255_235_167/20%)] transition-all duration-300 ease-in-out hover:bg-[#5e6681] hover:text-[#ffeba7] hover:shadow-[0_8px_24px_0_rgb(16_39_112/20%)] disabled:cursor-not-allowed disabled:opacity-50";

export default function Home() {
    const storedUser = getStoredUser();

    const [experience, setExperience] = useState(storedUser?.experience ?? 0);
    const [levelsCompleted, setLevelsCompleted] = useState(
        storedUser?.levels_completed ?? 0
    );
    const [saving, setSaving] = useState(false);

    const addExperienceFour = () => {
        setExperience((prev) => prev + 4);
    };

    const addExperienceOne = () => {
        setLevelsCompleted((prev) => prev + 1);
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

    if (!storedUser) {
        return (
            <p className="text-center text-sm text-[#a1a1aa]">
                Inicia sesión de nuevo para ver tu perfil.
            </p>
        );
    }

    return (
        <>
            <div className="max-w-sm text-center">
                <p className="text-2xl font-semibold text-[#d9d9d9]">
                    ¡Hola, {storedUser.name}!
                </p>
                <p className="mt-3 text-sm text-[#a1a1aa]">
                    Bienvenido de nuevo a PyGo. Sigue aprendiendo y sumando
                    experiencia.
                </p>
            </div>

            <div className="flex w-full max-w-56 flex-col gap-2 rounded-2xl bg-[#27272a] p-4 text-xs text-[#a1a1aa] shadow-lg">
                <p>
                    <span className="text-[#d9d9d9]">Experiencia:</span>{" "}
                    {experience}
                </p>
                <p>
                    <span className="text-[#d9d9d9]">Niveles completados:</span>{" "}
                    {levelsCompleted}
                </p>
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
    );
}
