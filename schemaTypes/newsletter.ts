import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'newsletter',
    title: 'Nieuwsbrief',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Titel',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'date',
            title: 'Datum',
            type: 'date',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'file',
            title: 'PDF Bestand',
            type: 'file',
            options: {
                accept: 'application/pdf'
            },
            validation: (rule) => rule.required(),
        })
    ],
    preview: {
        select: {
            title: 'title',
            date: 'date',
        },
        prepare(selection) {
            const { title, date } = selection
            return {
                title: title,
                subtitle: date
            }
        }
    }
})
