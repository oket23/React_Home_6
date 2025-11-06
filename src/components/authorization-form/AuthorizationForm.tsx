import { FaLock, FaUser } from "react-icons/fa";
import { useState } from "react";
import useFetch from "../../hooks/UseFetch.tsx";

interface IBody {
    username?: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

const AuthorizationForm = () => {
    const [isLoginMode, setIsLoginMode] = useState(true);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setErrors] = useState<{
        username?: string;
        email?: string;
        password?: string;
        confirmPassword?: string;
    }>({});

    const [successMessage, setSuccessMessage] = useState("");
    const [generalError, setGeneralError] = useState("");

    const { isLoading, request } = useFetch<IBody>();

    // Валідація форми
    const validateForm = () => {
        const newErrors: {
            username?: string;
            email?: string;
            password?: string;
            confirmPassword?: string;
        } = {};
        let isValid = true;

        if (!isLoginMode && username.trim().length < 3) {
            newErrors.username = "Ім'я користувача має бути хоча б 3 символи.";
            isValid = false;
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            newErrors.email = "Email має бути у форматі user@example.com.";
            isValid = false;
        }

        if (password.length < 6) {
            newErrors.password = "Пароль має бути мінімум 6 символів.";
            isValid = false;
        }

        if (!isLoginMode && password !== confirmPassword) {
            newErrors.confirmPassword = "Паролі не збігаються.";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Відправка форми
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setSuccessMessage("");
        setGeneralError("");

        if (!validateForm()) return;

        const body = isLoginMode
            ? { email, password }
            : { username, email, password, confirmPassword };

        try {
            await request("https://jsonplaceholder.typicode.com/posts", "POST", body);

            const message = isLoginMode ? "Успішний вхід!" : "Успішна реєстрація!";
            setSuccessMessage(message);

            setUsername("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
        } catch (e) {
            setGeneralError("Щось пішло не так. Спробуйте пізніше.");
        }
    };

    // Перемикання режиму
    const toggleMode = () => {
        setIsLoginMode((prev) => !prev);

        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setErrors({});
        setSuccessMessage("");
        setGeneralError("");
    };

    return (
        <div className="w-full mt-20 max-w-[420px] bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-xl px-10 py-8 shadow-[0_10px_25px_rgba(0,0,0,0.2)] font-sans">
            <form onSubmit={handleSubmit} noValidate>
                <h1 className="text-4xl text-center mb-6 font-semibold">
                    {isLoginMode ? "Login" : "Register"}
                </h1>

                {!isLoginMode && (
                    <div className="relative w-full h-12 my-6">
                        <input
                            type="text"
                            placeholder="Username"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className={`w-full h-full bg-white border-none outline-none rounded-full text-base text-gray-900 pl-5 pr-12 placeholder:text-gray-500 ${
                                errors.username ? "ring-2 ring-red-400" : ""
                            }`}
                        />
                        <FaUser className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-gray-600" />
                        {errors.username && (
                            <p className="text-red-300 text-xs ml-5">{errors.username}</p>
                        )}
                    </div>
                )}

                <div className="relative w-full h-12 my-6">
                    <input
                        type="email"
                        placeholder="Email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full h-full bg-white border-none outline-none rounded-full text-base text-gray-900 pl-5 pr-12 placeholder:text-gray-500 ${
                            errors.email ? "ring-2 ring-red-400" : ""
                        }`}
                    />
                    <FaUser className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-gray-600" />
                    {errors.email && (
                        <p className="text-red-300 text-xs ml-5">{errors.email}</p>
                    )}
                </div>

                <div className="relative w-full h-12 my-6">
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full h-full bg-white border-none outline-none rounded-full text-base text-gray-900 pl-5 pr-12 placeholder:text-gray-500 ${
                            errors.password ? "ring-2 ring-red-400" : ""
                        }`}
                    />
                    <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-gray-600" />
                    {errors.password && (
                        <p className="text-red-300 text-xs ml-5">{errors.password}</p>
                    )}
                </div>

                {!isLoginMode && (
                    <div className="relative w-full h-12 my-6">
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className={`w-full h-full bg-white border-none outline-none rounded-full text-base text-gray-900 pl-5 pr-12 placeholder:text-gray-500 ${
                                errors.confirmPassword ? "ring-2 ring-red-400" : ""
                            }`}
                        />
                        <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-base text-gray-600" />
                        {errors.confirmPassword && (
                            <p className="text-red-300 text-xs ml-5">
                                {errors.confirmPassword}
                            </p>
                        )}
                    </div>
                )}

                {isLoginMode && (
                    <div className="flex justify-between items-center text-sm -mt-3 mb-4">
                        <label className="flex items-center text-white cursor-pointer">
                            <input type="checkbox" className="accent-white mr-1.5" />
                            Remember me
                        </label>
                        <a href="#" className="text-white hover:underline">
                            Forgot password?
                        </a>
                    </div>
                )}

                {successMessage && (
                    <div className="flex items-center justify-center mt-4 text-sm text-green-500  rounded-full py-1 px-2">
                        {successMessage}
                    </div>
                )}

                {generalError && (
                    <div className="flex items-center justify-center mt-4 text-sm text-red-500  rounded-full py-1 px-2">
                        {generalError}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full h-11 bg-white border-none outline-none rounded-full shadow-md text-base text-gray-900 font-semibold mt-5 transition-colors duration-300 ease-in-out hover:bg-gray-100 ${
                        isLoading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                >
                    {isLoading ? "Processing..." : isLoginMode ? "Login" : "Register"}
                </button>

                <div className="text-sm text-center mt-5 text-white">
                    <p>
                        {isLoginMode
                            ? "Don't have an account?"
                            : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="text-white font-semibold hover:underline bg-transparent border-none cursor-pointer"
                        >
                            {isLoginMode ? "Register" : "Login"}
                        </button>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default AuthorizationForm;
