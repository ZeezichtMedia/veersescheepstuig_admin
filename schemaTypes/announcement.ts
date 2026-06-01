import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'announcement',
  title: 'Ledenportaal Meldingen',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      description: 'Bijv: Optreden Westkapelle 19 augustus',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Datum',
      type: 'date',
      options: {
        dateFormat: 'DD-MM-YYYY',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Locatie',
      type: 'string',
      description: 'Bijv: Bij Polderhuis Westkapelle',
    }),
    defineField({
      name: 'openbaar',
      title: 'Openbaar',
      type: 'boolean',
      description: 'Is dit optreden openbaar?',
      initialValue: true,
    }),
    defineField({
      name: 'tenue',
      title: 'Tenue',
      type: 'string',
      options: {
        list: [
          { title: 'Zomertenue', value: 'zomertenue' },
          { title: 'Wintertenue', value: 'wintertenue' },
          { title: 'Concerttenue', value: 'concerttenue' },
          { title: 'Tropentenue', value: 'tropentenue' },
        ],
      },
    }),
    defineField({
      name: 'zwartBoekje',
      title: 'Zwarte boekje meenemen',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'programma',
      title: 'Programma / Tijdschema',
      type: 'text',
      description: 'Tijdschema met tijden en activiteiten, één per regel',
    }),
    defineField({
      name: 'opmerking',
      title: 'Opmerking',
      type: 'text',
      description: 'Extra opmerkingen voor de leden',
    }),
  ],
  orderings: [
    {
      title: 'Datum (nieuwste eerst)',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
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
        subtitle: `${date ? date.split('-').reverse().join('-') : ''} ${location ? '- ' + location : ''}`,
      }
    },
  },
})
