// Garden page interaction functionality

document.addEventListener('DOMContentLoaded', function() {
    // Seasonal guide tab switching
    const seasonButtons = document.querySelectorAll('.season-btn');
    const seasonContents = document.querySelectorAll('.season-content');
    
    seasonButtons.forEach(button => {
        button.addEventListener('click', function() {
            const season = this.getAttribute('data-season');
            
            // Remove all active states
            seasonButtons.forEach(btn => btn.classList.remove('active'));
            seasonContents.forEach(content => content.classList.remove('active'));
            
            // Add current active state
            this.classList.add('active');
            document.getElementById(`${season}-content`).classList.add('active');
        });
    });
    
    // Map marker interaction
    const mapMarkers = document.querySelectorAll('.map-marker');
    
    mapMarkers.forEach(marker => {
        marker.addEventListener('click', function() {
            const plantSlug = this.getAttribute('data-plant');
            const plant = typeof getPlantBySlug === 'function' ? getPlantBySlug(plantSlug) : null;

            if (plant) {
                window.location.href = `plant.html?slug=${plant.slug}`;
                return;
            }

            alert(`A profile for ${this.querySelector('.marker-info').textContent} is not available yet.`);
        });
    });
    
});
