import "./FilterTabs.css";

function FilterTabs({ activeFilter, setActiveFilter }) {
    return (
        <div className="filter-tabs">
            <button
                className={activeFilter === "all" ? "active" : ""}
                onClick={() => setActiveFilter("all")}
            >
                Все
            </button>

            <button
                className={activeFilter === "not-started" ? "active" : ""}
                onClick={() => setActiveFilter("not-started")}
            >
                Не начато
            </button>

            <button
                className={activeFilter === "in-progress" ? "active" : ""}
                onClick={() => setActiveFilter("in-progress")}
            >
                В процессе
            </button>

            <button
                className={activeFilter === "completed" ? "active" : ""}
                onClick={() => setActiveFilter("completed")}
            >
                Завершено
            </button>
        </div>
    );
}

export default FilterTabs;