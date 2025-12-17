import { useParams, Link } from "react-router-dom";
import { useTechnologies } from "../hooks/useTechnologies";

function TechnologyDetail() {
    const { id } = useParams();
    const { technologies, updateTechnology } = useTechnologies();

    const tech = technologies.find((t) => t.id === Number(id));

    if (!tech) {
        return (
            <div className="page">
                <h1>Технология не найдена</h1>
                <Link to="/technologies">Назад</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <Link to="/technologies">← Назад</Link>
            <h1>{tech.title}</h1>
            <p>{tech.description}</p>

            <h3>Статус</h3>
            <button onClick={() => updateTechnology(tech.id, { status: "not-started" })}>Не начато</button>
            <button onClick={() => updateTechnology(tech.id, { status: "in-progress" })}>В процессе</button>
            <button onClick={() => updateTechnology(tech.id, { status: "completed" })}>Завершено</button>

            <h3>Заметки</h3>
            <p>{tech.notes || "Нет заметок"}</p>
        </div>
    );
}

export default TechnologyDetail;