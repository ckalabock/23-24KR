import { useState } from "react";
import "./TechnologyModal.css";

function TechnologyModal({ technology, onSave, onClose }) {
    if (!technology) return null;

    const [notes, setNotes] = useState(technology.notes || "");

    return (
        <div className="modal-background" onClick={onClose}>
            <div className="modal-window" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{technology.title}</h2>
                    <button className="close-button" onClick={onClose}>✖</button>
                </div>

                <textarea
                    rows="6"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />

                <div className="modal-actions">
                    <button className="btn btn-primary" onClick={() => onSave(technology.id, notes)}>
                        Сохранить
                    </button>
                    <button className="btn btn-secondary" onClick={onClose}>
                        Отмена
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TechnologyModal;