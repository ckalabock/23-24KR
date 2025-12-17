import { Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";

import Home from "./pages/Home";
import TechnologyList from "./pages/TechnologyList";
import TechnologyDetail from "./pages/TechnologyDetail";
import AddTechnology from "./pages/AddTechnology";

import "./App.css";

function App() {
    return (
        <div className="App">
            <Navigation />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/technologies" element={<TechnologyList />} />
                <Route path="/technology/:id" element={<TechnologyDetail />} />
                <Route path="/add" element={<AddTechnology />} />
            </Routes>
        </div>
    );
}

export default App;