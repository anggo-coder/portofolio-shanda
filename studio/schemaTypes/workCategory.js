import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'workCategory',
  title: 'Kategori Karya',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Judul', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) =>
        Rule.required().custom((value) =>
          value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current || '')
            ? true
            : 'Gunakan huruf kecil, angka, dan tanda hubung.',
        ),
    }),
    defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 4 }),
    defineField({ name: 'order', title: 'Urutan', type: 'number', validation: (Rule) => Rule.integer() }),
  ],
});
