import { getStoredUser } from "../services/api";

export default function Profile() {
    const storedUser = getStoredUser();

    if (!storedUser) {
        return (
            <p className="text-center text-sm text-[#a1a1aa]">
                Inicia sesión de nuevo para ver tu perfil.
            </p>
        );
    }

    const fullName = [storedUser.name, storedUser.middle_name, storedUser.last_name]
        .filter(Boolean)
        .join(" ");

    return (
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
            <p className="text-base font-semibold capitalize text-[#d9d9d9]">
                {fullName}
            </p>
            <p className="text-xs text-[#a1a1aa]">
                <span className="text-[#d9d9d9]">Tag:</span> @{storedUser.tag}
            </p>
        </div>
    );
}
