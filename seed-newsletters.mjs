import { createClient } from '@sanity/client'
import { config } from 'dotenv'
import fs from 'fs'
import path from 'path'

config()

const client = createClient({
    projectId: 'ac66g3f5',
    dataset: 'production',
    useCdn: false,
    apiVersion: '2024-03-01',
    token: process.env.SANITY_STUDIO_API_KEY
})

const docsPath = path.resolve('../veerse_scheepstuig_v2/public/docs')

const newslettersToUpload = [
    {
        filename: 'NB-december-2025.pdf',
        title: 'Nieuwsbrief December 2025',
        date: '2025-12-01'
    },
    {
        filename: 'Nieuwsbrief-Januari-2026.pdf',
        title: 'Nieuwsbrief Januari 2026',
        date: '2026-01-01'
    },
    {
        filename: 'Extra-Nieuwsbrief-januari-2026.pdf',
        title: 'Extra Nieuwsbrief Januari 2026',
        date: '2026-01-15'
    },
    {
        filename: 'Nieuwsbrief-februari-2026.pdf',
        title: 'Nieuwsbrief Februari 2026',
        date: '2026-02-01'
    }
]

async function seed() {
    if (!process.env.SANITY_STUDIO_API_KEY) {
        console.error("Error: Please provide a SANITY_STUDIO_API_KEY environment variable.");
        process.exit(1);
    }

    console.log('Seeding newsletters...');

    try {
        for (const item of newslettersToUpload) {
            const filePath = path.join(docsPath, item.filename)

            if (!fs.existsSync(filePath)) {
                console.warn(`File not found: ${filePath}`);
                continue;
            }

            console.log(`Uploading ${item.filename}...`);
            const fileStream = fs.createReadStream(filePath);

            // Upload asset
            const asset = await client.assets.upload('file', fileStream, {
                filename: item.filename
            });
            console.log(`Asset uploaded with id: ${asset._id}`);

            // Create document
            console.log(`Creating document for ${item.title}...`);
            const doc = {
                _type: 'newsletter',
                title: item.title,
                date: item.date,
                file: {
                    _type: 'file',
                    asset: {
                        _type: 'reference',
                        _ref: asset._id
                    }
                }
            };

            await client.create(doc);
            console.log(`Created newsletter: ${item.title}`);
        }

        console.log('Newsletter seeding successful!');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
}

seed();
