import { useState } from "react";

import { useTechnologies } from "../hooks/useTechnologies";
import TechnologyCard from "../components/TechnologyCard";
import FilterTabs from "../components/FilterTabs";
import Statistics from "../components/Statistics";
import ProgressBar from "../components/ProgressBar";
import QuickActions from "../components/QuickActions";
import TechnologyModal from "../components/TechnologyModal";

function TechnologyList() {
    const {
        technologies,
        setTechnologies,
        filteredTechnologies,
        filter,
        setFilter,
        updateTechnology,
        stats,
    } = useTechnologies();

    const [searchQuery, setSearchQuery] = useState("");
    const [editingTech, setEditingTech] = useState(null);

    const handleStatusChange = (id) => {
        const tech = technologies.find((t) => t.id === id);
        if (!tech) return;

        const next =
            tech.status === "not-started"
                ? "in-progress"
                : tech.status === "in-progress"
                    ? "completed"
                    : "not-started";

        updateTechnology(id, { status: next });
    };

    const handleSaveNotes = (id, notes) => {
        updateTechnology(id, { notes });
        setEditingTech(null);
    };

    const visible = filteredTechnologies.filter((t) => {
        const q = searchQuery.toLowerCase();
        return (
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q)
        );
    });


    return (
        <div className="page">
            <h1>Все технологии</h1>

            <Statistics stats={stats} />
            <ProgressBar stats={stats} />

            <input
                type="text"
                placeholder="Поиск..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
            />

            <QuickActions technologies={technologies} setTechnologies={setTechnologies} />

            <FilterTabs activeFilter={filter} setActiveFilter={setFilter} />

            <div className="technologies-grid">
                {visible.map((tech) => (
                    <TechnologyCard
                        key={tech.id}
                        technology={tech}
                        onStatusChange={handleStatusChange}
                        onEdit={() => setEditingTech(tech)}
                    />
                ))}
            </div>


            <TechnologyModal
                technology={editingTech}
                onSave={handleSaveNotes}
                onClose={() => setEditingTech(null)}
            />
        </div>
    );
}

export default TechnologyList;