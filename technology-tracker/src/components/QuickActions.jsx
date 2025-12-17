import "./QuickActions.css";

function QuickActions({ technologies, setTechnologies }) {
    const completeAll = () => {
        setTechnologies((prev) =>
            prev.map((t) => ({ ...t, status: "completed" }))
        );
    };

    const resetAll = () => {
        setTechnologies((prev) =>
            prev.map((t) => ({ ...t, status: "not-started" }))
        );
    };

    const randomNext = () => {
        const notStarted = technologies.filter((t) => t.status === "not-started");

        if (notStarted.length === 0) {
            alert("Нет технологий со статусом 'Не начато'");
            return;
        }

        const random = notStarted[Math.floor(Math.random() * notStarted.length)];

        setTechnologies((prev) =>
            prev.map((t) =>
                t.id === random.id ? { ...t, status: "in-progress" } : t
            )
        );

        alert(`🎯 Следующая технология: ${random.title}`);
    };

    return (
        <div className="quick-actions">
            <h3>Быстрые действия</h3>

            <div className="actions-buttons">
                <button onClick={completeAll} className="action-btn complete-all">✔ Завершить всё</button>
                <button onClick={resetAll} className="action-btn reset-all">🔄 Сбросить</button>
                <button onClick={randomNext} className="action-btn random-next">🎲 Случайная</button>
            </div>
        </div>
    );
}

export default QuickActions;