import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'gallery',
    title: 'Foto\'s & Video\'s',
    type: 'document',
    fields: [
        defineField({
            name: 'draft',
            title: 'Toon op website?',
            type: 'boolean',
            initialValue: true,
            description: 'Zet uit om hem tijdelijk te verbergen op de website',
        }),
        defineField({
            name: 'date',
            title: 'Datum (Aanmaakdatum/Voor Sortering)',
            type: 'date',
            validation: (Rule) => Rule.required(),
            options: {
                dateFormat: 'DD-MM-YYYY',
            },
        }),
        defineField({
            name: 'title',
            title: 'Titel Galerij / Video',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Subtekst / Korte beschrijving',
            type: 'text',
            description: '(Optioneel)',
        }),
        defineField({
            name: 'url',
            title: 'Link naar album/video',
            type: 'url',
            description: 'Voorbeeld: Link naar Google Photos album, YouTube, etc.',
        }),
        defineField({
            name: 'thumbnail',
            title: 'Omslagfoto',
            type: 'image',
            description: '(Optioneel) Wordt getoond als kaft van dit album',
            options: {
                hotspot: true,
            },
        }),
    ],
    preview: {
        select: {
            title: 'title',
            date: 'date',
            media: 'thumbnail',
        },
        prepare(selection) {
            const { title, date, media } = selection
            return {
                title: title,
                subtitle: date ? date.split('-').reverse().join('-') : '',
                media: media,
            }
        }
    }
})
