import { defineField, defineType, defineArrayMember } from 'sanity'

export default defineType({
    name: 'musicpiece',
    title: 'Muziekstuk (Ledenportaal)',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Titel',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'composer',
            title: 'Componist / Arrangeur',
            type: 'string',
            description: 'Optioneel',
        }),
        defineField({
            name: 'category',
            title: 'Categorie',
            type: 'string',
            options: {
                list: [
                    { title: 'Shanty', value: 'shanty' },
                    { title: 'Sea ballad', value: 'ballad' },
                    { title: 'Moderne folksong', value: 'folk' },
                    { title: 'Overig', value: 'overig' },
                ],
            },
        }),
        defineField({
            name: 'language',
            title: 'Taal',
            type: 'string',
            description: 'Bijv: Nederlands, Engels, Duits',
        }),
        defineField({
            name: 'files',
            title: 'Bestanden',
            description:
                'Sleep meerdere bestanden tegelijk hierheen om ze in bulk toe te voegen. Per bestand kun je daarna nog een label invullen (bv. "Tenor 1", "Partituur", "Oefenopname").',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'object',
                    name: 'musicFile',
                    title: 'Bestand',
                    fields: [
                        defineField({
                            name: 'label',
                            title: 'Label',
                            type: 'string',
                            description: 'Bijv: Tenor 1, Bas 2, Partituur, Oefenopname, Tekst',
                        }),
                        defineField({
                            name: 'file',
                            title: 'Bestand',
                            type: 'file',
                            description:
                                'Finale (.mus, .musx), PDF, MIDI, MusicXML, audio (mp3) of een ander formaat',
                            validation: (rule) => rule.required(),
                        }),
                    ],
                    preview: {
                        select: {
                            label: 'label',
                            filename: 'file.asset.originalFilename',
                        },
                        prepare({ label, filename }) {
                            return {
                                title: label || filename || 'Bestand',
                                subtitle: label && filename ? filename : undefined,
                            }
                        },
                    },
                }),
            ],
        }),
    ],
    orderings: [
        {
            title: 'Titel (A-Z)',
            name: 'titleAsc',
            by: [{ field: 'title', direction: 'asc' }],
        },
    ],
    preview: {
        select: {
            title: 'title',
            composer: 'composer',
            files: 'files',
        },
        prepare({ title, composer, files }) {
            const count = Array.isArray(files) ? files.length : 0
            return {
                title,
                subtitle: `${composer ? composer + ' • ' : ''}${count} bestand${count === 1 ? '' : 'en'}`,
            }
        },
    },
})
