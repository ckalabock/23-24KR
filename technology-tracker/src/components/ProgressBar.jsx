import "./ProgressBar.css";

function ProgressBar({ stats }) {
    const percent =
        stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

    return (
        <div className="progress-section">
            <div className="progress-header">
                <span>Прогресс</span>
                <span>{percent}%</span>
            </div>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: "${percent}%" }}
                ></div>
            </div>
        </div>
    );
}

export default ProgressBar;