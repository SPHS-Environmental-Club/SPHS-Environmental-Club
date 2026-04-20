document.addEventListener('DOMContentLoaded', () => {
    const plantGrid = document.getElementById('plant-grid');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const filterStatus = document.getElementById('filter-status');

    if (!plantGrid || filterButtons.length === 0 || !filterStatus) {
        return;
    }

    const updateActiveButton = (filter) => {
        filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === filter;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    };

    const createPlantCard = (plant) => {
        const card = document.createElement('article');
        card.className = `plant-card ${plant.type}`;

        card.innerHTML = `
            <div class="plant-image">
                <img src="${plant.image}" alt="${plant.name}">
            </div>
            <div class="plant-info">
                <span class="plant-type">${plant.label}</span>
                <h3>${plant.name}</h3>
                <p><em>${plant.latin}</em></p>
                <p>${plant.description}</p>
                <a class="btn" href="plant.html?slug=${plant.slug}">View Profile</a>
            </div>
        `;

        return card;
    };

    const renderPlants = (plants, filter) => {
        plantGrid.innerHTML = "";
        const filterLabel = getFilterLabel(filter);

        if (plants.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'plant-empty';
            emptyState.textContent = `No plants are listed in ${filterLabel} yet.`;
            plantGrid.appendChild(emptyState);
        } else {
            plants.forEach((plant) => {
                plantGrid.appendChild(createPlantCard(plant));
            });
        }

        if (filter === 'all') {
            filterStatus.textContent = `Showing all ${plants.length} plants in the garden collection.`;
        } else {
            filterStatus.textContent = `Showing ${plants.length} ${plants.length === 1 ? 'plant' : 'plants'} in ${filterLabel}.`;
        }
    };

    const applyFilter = (filter) => {
        const filteredPlants = filter === 'all'
            ? PLANTS
            : PLANTS.filter((plant) => plant.type === filter);

        updateActiveButton(filter);
        renderPlants(filteredPlants, filter);
    };

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            applyFilter(button.dataset.filter);
        });
    });

    applyFilter('all');
});
