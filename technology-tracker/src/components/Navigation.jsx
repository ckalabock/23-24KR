import { Link } from "react-router-dom";

function Navigation() {
    return (
        <nav style={{ paddingBottom: "10px" }}>
            <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
                <li><Link to="/">Главная</Link></li>
                <li><Link to="/technologies">Технологии</Link></li>
                <li><Link to="/add">Добавить технологию</Link></li>
            </ul>
            <hr />
        </nav>
    );
}

export default Navigation;