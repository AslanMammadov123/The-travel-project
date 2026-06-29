const tourData = {
    destinations: {
        qabala: {
            id: 'qabala',
            name: 'Qabala',
            description: 'Experience the stunning nature and outdoor adventures in the forested mountains of Qabala.',
            basePrice: 150,
            coordinates: [40.9833, 47.8500], // Lat, Lng
            photos: [
                'images/qabala_nature.jpg', // Placeholders, can be replaced by real images later
                'images/qabala_resort.jpg'
            ]
        },
        shahdag: {
            id: 'shahdag',
            name: 'Shahdag',
            description: 'Conquer the ridges of Shahdag in our premium alpine resorts and skiing slopes.',
            basePrice: 200,
            coordinates: [41.3500, 48.1500],
            photos: [
                'images/shahdag_alpine.png',
                'images/shahdag_resort.jpg'
            ]
        },
        sheki: {
            id: 'sheki',
            name: 'Sheki',
            description: 'Unlock private access to ancient palaces and meet master artisans in the historic city of Sheki.',
            basePrice: 120,
            coordinates: [41.2000, 47.1667],
            photos: [
                'images/sheki_crafts.png',
                'images/sheki_palace.jpg'
            ]
        },
        baku: {
            id: 'baku',
            name: 'Baku (City Tour)',
            description: 'Cosmopolitan nights, elite gastronomy, and restricted access to exclusive venues.',
            basePrice: 100,
            coordinates: [40.4093, 49.8671],
            photos: [
                'images/baku_cosmopolitan.png',
                'images/baku_night.jpg'
            ]
        }
    },
    drivers: {
        'g-class': {
            id: 'g-class',
            name: 'Mercedes-Benz G-Class (SUV)',
            dailyRate: 400,
            image: 'images/g_class.png'
        },
        'v-class': {
            id: 'v-class',
            name: 'Mercedes-Benz V-Class (Executive Van)',
            dailyRate: 350,
            image: 'images/v_class.png'
        },
        's-class': {
            id: 's-class',
            name: 'Mercedes-Maybach S-Class',
            dailyRate: 500,
            image: 'images/s_class.png'
        },
        'range-rover': {
            id: 'range-rover',
            name: 'Range Rover Autobiography',
            dailyRate: 450,
            image: 'images/range_rover.png'
        }
    },
    activities: {
        'wine-tasting': {
            id: 'wine-tasting',
            name: 'Exclusive Wine Tasting',
            price: 80
        },
        'off-road': {
            id: 'off-road',
            name: 'Off-Road Alpine Pursuit',
            price: 150
        },
        'historical-guide': {
            id: 'historical-guide',
            name: 'Private Master Historian',
            price: 100
        },
        'private-chef': {
            id: 'private-chef',
            name: 'Private Chef Table Experience',
            price: 250
        }
    }
};
