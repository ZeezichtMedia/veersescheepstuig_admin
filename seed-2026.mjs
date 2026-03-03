import { createClient } from '@sanity/client'
import { config } from 'dotenv'
config()

const client = createClient({
    projectId: 'ac66g3f5',
    dataset: 'production',
    useCdn: false,
    apiVersion: '2024-03-01',
    token: process.env.SANITY_STUDIO_API_KEY
})

const concertsToUpdate = [
    {
        _type: 'concert',
        title: 'Kerstvakantie',
        date: '2026-01-01',
        time: '',
        location: '',
        info: 't/m 2 jan'
    },
    {
        _type: 'concert',
        title: 'Ellisdiek',
        date: '2026-01-04',
        time: '',
        location: '',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Jacobskerk',
        date: '2026-02-07',
        time: '',
        location: '',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Krokusvakantie',
        date: '2026-02-16',
        time: '',
        location: '',
        info: '16 t/m 20 feb'
    },
    {
        _type: 'concert',
        title: 'Pasen',
        date: '2026-04-03',
        time: '',
        location: '',
        info: '3 t/m 6 apr'
    },
    {
        _type: 'concert',
        title: 'Aanvraag Vlissingen Spanjarden',
        date: '2026-04-11',
        time: '',
        location: 'Vlissingen',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Meivakantie',
        date: '2026-04-20',
        time: '',
        location: '',
        info: '20apr. t/m 1 mei / 5 mei'
    },
    {
        _type: 'concert',
        title: 'Zierikzee Neptunis 25 jaar',
        date: '2026-05-02',
        time: '',
        location: 'Zierikzee',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Hemelvaart',
        date: '2026-05-14',
        time: '',
        location: '',
        info: '14 + 15 mei'
    },
    {
        _type: 'concert',
        title: 'Manhuistuin',
        date: '2026-05-31',
        time: '',
        location: 'Manhuistuin',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Vlissingen Maritiem',
        date: '2026-06-06',
        time: '',
        location: 'Vlissingen',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Benefietconcert ?',
        date: '2026-06-06',
        time: '',
        location: '',
        info: ''
    },
    {
        _type: 'concert',
        title: 'Zomer',
        date: '2026-07-13',
        time: '',
        location: '',
        info: 'Vanaf 13 juli'
    },
    {
        _type: 'concert',
        title: 'Westkapelle',
        date: '2026-08-19',
        time: '',
        location: 'Westkapelle',
        info: 'Woensdag'
    },
    {
        _type: 'concert',
        title: 'België Ter Reede ?',
        date: '2026-08-21',
        time: '',
        location: 'België',
        info: 'Weekend'
    },
    {
        _type: 'concert',
        title: 'Herfstvakantie',
        date: '2026-10-19',
        time: '',
        location: '',
        info: '19 t/m 23 okt'
    },
    {
        _type: 'concert',
        title: 'Kerstvakantie',
        date: '2026-12-21',
        time: '',
        location: '',
        info: '21 dec t/m 1 jan 2027'
    }
];

async function seed() {
    if (!process.env.SANITY_STUDIO_API_KEY) {
        console.error("Error: Please provide a SANITY_STUDIO_API_KEY environment variable.");
        process.exit(1);
    }

    console.log('Seeding the dataset...');

    try {
        console.log('Fetching old concerts...');
        const existingConcerts = await client.fetch(`*[_type == "concert"]`);
        console.log(`Found ${existingConcerts.length} old concerts, deleting them...`);
        for (const doc of existingConcerts) {
            await client.delete(doc._id);
            console.log(`Deleted ${doc._id}`);
        }

        console.log('Inserting new concerts...');
        for (const concert of concertsToUpdate) {
            const res = await client.create(concert);
            console.log(`Created concert: ${concert.title}`);
        }

        console.log('Seeding successful!');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
}

seed();
