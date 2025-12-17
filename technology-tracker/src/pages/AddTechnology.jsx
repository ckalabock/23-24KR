import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTechnologies } from "../hooks/useTechnologies";

function AddTechnology() {
    const navigate = useNavigate();
    const { addTechnology } = useTechnologies();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        addTechnology({
            id: Date.now(),
            title,
            description,
            status: "not-started",
            notes: "",
        });

        navigate("/technologies");
    };

    return (
        <div className="page">
            <h1>Добавить технологию</h1>

            <form
                onSubmit={handleSubmit}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    maxWidth: "400px",
                }}
            >
                <input
                    placeholder="Название"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    style={{
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                    }}
                />

                <textarea
                    placeholder="Описание"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="5"
                    style={{
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        resize: "none",
                    }}
                />

                <button
                    type="submit"
                    style={{
                        padding: "12px",
                        borderRadius: "8px",
                        border: "none",
                        background: "#4ecdc4",
                        color: "white",
                        fontSize: "18px",
                        cursor: "pointer",
                    }}
                >
                    Добавить
                </button>
            </form>
        </div>
    );
}

export default AddTechnology;