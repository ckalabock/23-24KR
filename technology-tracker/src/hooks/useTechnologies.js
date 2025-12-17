import useLocalStorage from "./useLocalStorage";

// --- ДЕФОЛТНЫЕ ТЕХНОЛОГИИ ---
// Появятся ТОЛЬКО при первом запуске
const defaultTechnologies = [
    {
        id: 1,
        title: "HTML",
        description: "Основы разметки веб-страниц",
        status: "not-started",
        notes: ""
    },
    {
        id: 2,
        title: "CSS",
        description: "Стилизация и визуальное оформление сайтов",
        status: "not-started",
        notes: ""
    },
    {
        id: 3,
        title: "JavaScript",
        description: "Логика, интерактивность и динамика веб-приложений",
        status: "not-started",
        notes: ""
    },
    {
        id: 4,
        title: "React",
        description: "JS-библиотека для создания UI",
        status: "not-started",
        notes: ""
    },
];

export function useTechnologies() {
    // Если localStorage пустой → загружаем дефолтный список
    const [technologies, setTechnologies] = useLocalStorage(
        "technologies",
        defaultTechnologies
    );

    const [filter, setFilter] = useLocalStorage("filter", "all");

    const filteredTechnologies =
        filter === "all"
            ? technologies
            : technologies.filter((t) => t.status === filter);

    const stats = {
        total: technologies.length,
        completed: technologies.filter((t) => t.status === "completed").length,
        inProgress: technologies.filter((t) => t.status === "in-progress").length,
        notStarted: technologies.filter((t) => t.status === "not-started").length,
    };

    const addTechnology = (tech) => {
        setTechnologies((prev) => [...prev, tech]);
    };

    const updateTechnology = (id, updates) => {
        setTechnologies((prev) =>
            prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
        );
    };

    return {
        technologies,
        filteredTechnologies,
        filter,
        setFilter,
        updateTechnology,
        setTechnologies,
        addTechnology,
        stats,
    };
}