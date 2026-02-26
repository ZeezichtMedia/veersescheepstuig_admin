import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'concert',
    title: 'Concerten',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Titel',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Datum van Optreden',
            type: 'date',
            options: {
                dateFormat: 'DD-MM-YYYY',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'time',
            title: 'Tijd',
            type: 'string',
            description: 'Voorbeeld: 14:00 - 15:30 (Optioneel)',
        }),
        defineField({
            name: 'location',
            title: 'Locatie',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'info',
            title: 'Extra Info',
            type: 'text',
            description: "Voorbeeld: 'Besloten optreden' of 'Toegang Gratis' (Optioneel)",
        }),
    ],
    preview: {
        select: {
            title: 'title',
            date: 'date',
            location: 'location',
        },
        prepare(selection) {
            const { title, date, location } = selection
            return {
                title: title,
                subtitle: `${date ? date.split('-').reverse().join('-') : ''} - ${location || ''}`,
            }
        }
    }
})
