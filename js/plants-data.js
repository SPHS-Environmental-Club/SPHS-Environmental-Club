const PLANTS = [
    {
        slug: "common-lambsquarters",
        name: "Common Lambsquarters",
        latin: "Chenopodium album",
        type: "weed",
        label: "Volunteer Plant",
        image: "assets/CommonLambsquarters.jpg",
        description: "A hardy edible wild plant that thrives in disturbed soils and quickly fills open space.",
        habitat: "Sunny garden edges, disturbed soil, and open beds",
        bloomSeason: "Summer to fall",
        wildlifeValue: "Its seeds can feed birds, and its dense growth gives small insects shelter.",
        careTips: "Pull or thin plants before they overcrowd nearby natives if you want to keep it controlled.",
        highlight: "Young leaves are edible when harvested carefully from clean growing areas."
    },
    {
        slug: "foothill-penstemon",
        name: "Foothill Penstemon",
        latin: "Penstemon heterophyllus",
        type: "flower",
        label: "Flower",
        image: "assets/FoothillPenstemon.jpg",
        description: "A drought-tolerant native flower with vivid blue-purple blooms that stand out in dry landscapes.",
        habitat: "Foothills, rocky slopes, and well-drained garden beds",
        bloomSeason: "Spring to early summer",
        wildlifeValue: "Provides nectar for native bees, butterflies, and hummingbirds.",
        careTips: "Give it full sun and sharp drainage, and avoid overwatering once established.",
        highlight: "Its cool-toned flowers make it one of the most eye-catching California natives in bloom."
    },
    {
        slug: "opuntia",
        name: "Opuntia",
        latin: "Opuntia spp.",
        type: "cactus",
        label: "Cactus",
        image: "assets/Opuntia.jpg",
        description: "A paddle cactus with edible fruit and strong drought tolerance for hot, exposed areas.",
        habitat: "Dry slopes, rocky soils, and sunny low-water gardens",
        bloomSeason: "Late spring to summer",
        wildlifeValue: "Flowers support pollinators, and fruits can feed birds and other wildlife.",
        careTips: "Plant in full sun with excellent drainage, and handle pads carefully because of spines and glochids.",
        highlight: "Its sculptural shape adds strong form and texture to the garden year-round."
    },
    {
        slug: "redroot-pigweed",
        name: "Redroot Pigweed",
        latin: "Amaranthus retroflexus",
        type: "weed",
        label: "Volunteer Plant",
        image: "assets/RedrootPigweed.jpg",
        description: "A fast-growing annual that often appears in open, sunny spaces with recently disturbed soil.",
        habitat: "Fields, pathways, and exposed garden beds",
        bloomSeason: "Summer to fall",
        wildlifeValue: "Produces abundant seed that can become a food source for birds.",
        careTips: "Remove before it seeds heavily if you do not want it spreading through the garden.",
        highlight: "Its reddish root and dense seed heads make it easy to recognize once mature."
    },
    {
        slug: "sticky-monkey-flower",
        name: "Sticky Monkey Flower",
        latin: "Diplacus aurantiacus",
        type: "flower",
        label: "Flower",
        image: "assets/StickyMonkeyFlower.jpg",
        description: "A vivid orange California native that brings long-lasting color and a shrubby form.",
        habitat: "Coastal scrub, dry slopes, and warm well-drained gardens",
        bloomSeason: "Spring through summer",
        wildlifeValue: "A favorite nectar source for hummingbirds, bees, and butterflies.",
        careTips: "Needs sun, good airflow, and occasional pruning to keep a tidy shape after blooming.",
        highlight: "Its glowing flowers can keep the garden looking bright through the hottest months."
    },
    {
        slug: "stinkwort",
        name: "Stinkwort",
        latin: "Dittrichia graveolens",
        type: "herb",
        label: "Herb",
        image: "assets/Stinkwort.jpg",
        description: "An aromatic plant with narrow leaves and a sharp scent released when brushed or crushed.",
        habitat: "Road edges, dry open spaces, and disturbed sites",
        bloomSeason: "Late summer to fall",
        wildlifeValue: "Adds cover for small insects, though it is often managed carefully where it spreads aggressively.",
        careTips: "Wear gloves when handling it and remove it early if you are trying to limit spread.",
        highlight: "Its strong smell makes it memorable even before the flowers appear."
    },
    {
        slug: "toyon",
        name: "Toyon",
        latin: "Heteromeles arbutifolia",
        type: "shrub",
        label: "Shrub",
        image: "assets/Toyon.jpg",
        description: "An evergreen shrub with glossy leaves, white flower clusters, and bright red winter berries.",
        habitat: "Chaparral, coastal sage scrub, and drought-tolerant hedgerows",
        bloomSeason: "Summer flowers, winter berries",
        wildlifeValue: "Supports pollinators with flowers and birds with berry clusters later in the year.",
        careTips: "Plant in sun to part shade and water deeply while establishing, then only occasionally.",
        highlight: "Toyon is one of the signature shrubs of Southern California native landscapes."
    },
    {
        slug: "white-sage",
        name: "White Sage",
        latin: "Salvia apiana",
        type: "herb",
        label: "Herb",
        image: "assets/WhiteSage.jpg",
        description: "A fragrant native sage known for silvery foliage, upright flower stalks, and medicinal use.",
        habitat: "Dry slopes, coastal sage scrub, and sunny low-water gardens",
        bloomSeason: "Spring to early summer",
        wildlifeValue: "Its flowers provide nectar for bees, butterflies, and hummingbirds.",
        careTips: "Give it full sun, lean soil, and excellent drainage, and avoid summer overwatering.",
        highlight: "The soft silver leaves make it visually striking even when it is not in bloom."
    }
];

function getPlantBySlug(slug) {
    return PLANTS.find((plant) => plant.slug === slug) || null;
}

function getFilterLabel(filter) {
    const labels = {
        all: "All Plants",
        flower: "Flowers",
        shrub: "Shrubs",
        herb: "Herbs",
        cactus: "Cacti",
        weed: "Volunteer Plants"
    };

    return labels[filter] || "this category";
}
