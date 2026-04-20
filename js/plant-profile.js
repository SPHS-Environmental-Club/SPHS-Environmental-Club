document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const plant = slug ? getPlantBySlug(slug) : null;

    const profileGrid = document.getElementById("plant-profile");
    const notFound = document.getElementById("profile-not-found");

    if (!plant) {
        document.title = "Plant Profile Not Found";
        profileGrid.classList.add("hidden");
        notFound.classList.remove("hidden");
        return;
    }

    document.title = `${plant.name} | Plant Profile`;

    setText("plant-name", plant.name);
    setText("plant-description", plant.description);
    setText("plant-type", plant.label);
    setText("plant-heading", `${plant.name} Overview`);
    setHTML("plant-latin", `<em>${plant.latin}</em>`);
    setText("plant-highlight", plant.highlight);
    setText("plant-habitat", plant.habitat);
    setText("plant-bloom-season", plant.bloomSeason);
    setText("plant-wildlife-value", plant.wildlifeValue);
    setText("plant-care-tips", plant.careTips);

    const image = document.getElementById("plant-image");
    image.src = plant.image;
    image.alt = plant.name;
});

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function setHTML(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.innerHTML = value;
    }
}
