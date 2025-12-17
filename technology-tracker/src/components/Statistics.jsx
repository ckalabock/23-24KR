import "./Statistics.css";

function Statistics({ stats }) {
    return (
        <div className="statistics">
            <h2>Статистика</h2>

            <div className="stats-grid">
                <div className="stat-item">
                    <div className="stat-number">{stats.total}</div>
                    <div className="stat-label">Всего</div>
                </div>

                <div className="stat-item">
                    <div className="stat-number">{stats.completed}</div>
                    <div className="stat-label">Завершено</div>
                </div>

                <div className="stat-item">
                    <div className="stat-number">{stats.inProgress}</div>
                    <div className="stat-label">В процессе</div>
                </div>

                <div className="stat-item">
                    <div className="stat-number">{stats.notStarted}</div>
                    <div className="stat-label">Не начато</div>
                </div>
            </div>
        </div>
    );
}

export default Statistics;