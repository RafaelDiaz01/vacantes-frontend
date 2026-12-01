import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/VacanciesPage/Hero.jsx";
import JobList from "../components/VacanciesPage/JobMain/JobList.jsx";
import { obtenerVacantes } from "../services/vacantesService.js";

/**
 * Renders the home page and coordinates job search navigation.
 */
function HomePage() {
    const navigate = useNavigate();
    const [vacancies, setVacancies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadVacancies() {
            try {
                const result = await obtenerVacantes(controller.signal);
                setVacancies(result);
            } catch {
                if (!controller.signal.aborted) {
                    setLoadError("No fue posible cargar las vacantes. Inténtalo de nuevo más tarde.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        loadVacancies();
        return () => controller.abort();
    }, []);

    /**
     * Builds the search query and redirects users to the vacancies page.
     *
     * @param {string} searchTerm - The job title, skill, or keyword to search for.
     */
    const handleJobSearch = (searchTerm) => {
        const trimmedSearchTerm = searchTerm.trim();
        const searchParams = new URLSearchParams();

        if (trimmedSearchTerm) {
            searchParams.set("search", trimmedSearchTerm);
        }

        const queryString = searchParams.toString();

        navigate(`/empleos${queryString ? `?${queryString}` : ""}`);
    };

    return (
        <main className="w-full">
            <Hero onSearch={handleJobSearch} />
            <JobList
                vacancies={vacancies}
                isLoading={isLoading}
                error={loadError}
            />
        </main>
    );
}

export default HomePage;