// scripts/seed.mjs
import { createClient } from '@sanity/client'

// Use the same config as your frontend
const client = createClient({
    projectId: 'ac66g3f5', // je project ID 
    dataset: 'production', // je dataset naam
    useCdn: false,
    apiVersion: '2024-03-01',
    token: process.env.SANITY_API_TOKEN // We need an API token to write data
})

const concerts = [
    {
        _type: 'concert',
        title: 'Voorjaarsconcert Vlissingen',
        date: '2024-05-15',
        time: '14:30',
        location: 'Maritiem MuZEEum, Vlissingen',
        info: 'Een gezellige middag vol zeemansliederen in het museum.'
    },
    {
        _type: 'concert',
        title: 'Zomerfestival Veere',
        date: '2024-07-22',
        time: '19:00',
        location: 'Markt, Veere',
        info: 'Jaarlijks optreden tijdens het zomerfestival op het historische marktplein.'
    },
    {
        _type: 'concert',
        title: 'Shantyfestival Terneuzen',
        date: '2024-09-08',
        location: 'Scheldeboulevard, Terneuzen',
        info: 'Groot festival met shantykoren uit binnen- en buitenland.'
    }
];

const galleries = [
    {
        _type: 'gallery',
        draft: false,
        title: 'Zomeroptreden Veere 2023',
        date: '2023-07-15',
        description: 'Een prachtige avond op de markt in Veere tijdens het jaarlijkse dorpsfeest.',
        url: 'https://photos.google.com/share/...', // Dit zou een echte link zijn
        // Voor testdoeleinden laten we de image even weg, of je moet een asset reference maken,
        // wat iets complexer is voor een simpel script. Sanity frontend is al gemaakt met fallbacks!
    },
    {
        _type: 'gallery',
        draft: false,
        title: 'Shantyfestival Rotterdam',
        date: '2023-09-02',
        description: 'Videocompilatie van ons optreden op het grote Shantyfestival in Rotterdam.',
        url: 'https://youtube.com/watch?v=...'
    }
];

async function seed() {
    if (!process.env.SANITY_API_TOKEN) {
        console.error("Error: Please provide a SANITY_API_TOKEN environment variable.");
        console.error("You can create one at https://manage.sanity.io/projects/ac66g3f5/api");
        process.exit(1);
    }

    console.log('Seeding the dataset...');

    try {
        // Insert concerts
        for (const concert of concerts) {
            const res = await client.create(concert);
            console.log(`Created concert with id ${res._id}`);
        }

        // Insert galleries
        for (const gallery of galleries) {
            const res = await client.create(gallery);
            console.log(`Created gallery with id ${res._id}`);
        }

        console.log('Seeding successful!');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
}

seed();
