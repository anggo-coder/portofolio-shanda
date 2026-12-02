import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'galleryPhoto',
  title: 'Foto Galeri',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Gambar',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (Rule) => Rule.required().min(1),
        }),
      ],
    }),
    defineField({ name: 'order', title: 'Urutan', type: 'number', validation: (Rule) => Rule.integer() }),
  ],
});
