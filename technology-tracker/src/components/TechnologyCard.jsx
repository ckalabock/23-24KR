import "./TechnologyCard.css";

function TechnologyCard({ technology, onStatusChange, onEdit }) {
    const { id, title, description, status, notes } = technology;

    return (
        <div className={`technology-card status-${status}`} onClick={() => onStatusChange(id)}>
            <div className="card-header">
                <h3>{title}</h3>
                <button
                    className="edit-btn"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit(technology);
                    }}
                >
                    ✏️
                </button>
            </div>

            <p className="description">{description}</p>

            {notes && (
                <div className="notes-preview">
                    <b>Заметки:</b> {notes.substring(0, 50)}...
                </div>
            )}

            <div className="status-info">
                {status === "not-started" && "Не начато"}
                {status === "in-progress" && "В процессе"}
                {status === "completed" && "Завершено"}
            </div>
        </div>
    );
}

export default TechnologyCard;