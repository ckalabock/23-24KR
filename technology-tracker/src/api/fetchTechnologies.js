export async function fetchTechnologies(query = "") {
    const url = "https://api.example.com/technologies?search=${query}";

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error("Ошибка загрузки данных");
    }

    return await res.json();
}