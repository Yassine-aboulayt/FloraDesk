export async function load(){
    try{
        const res = await fetch("./Data/plants.json");

        if (!res.ok) {
            throw new Error("Impossible de charger les plantes.");
    }

    const data = await res.json();
    return data.plants;
    } catch (error) {
    console.error(error);
    return null;
    }
}