import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'roadmapItem',
  title: 'Riwayat Hidup',
  type: 'document',
  fields: [
    defineField({
      name: 'type',
      title: 'Jenis',
      type: 'string',
      options: {
        list: [
          { title: 'Pendidikan', value: 'education' },
          { title: 'Pengalaman Kerja', value: 'workExperience' },
          { title: 'Organisasi', value: 'organization' },
          { title: 'Pencapaian / Prestasi', value: 'achievement' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'period', title: 'Periode', type: 'string', description: 'Contoh: Angkatan 2024 atau 2025.' }),
    defineField({ name: 'title', title: 'Judul', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'institution', title: 'Institusi', type: 'string' }),
    defineField({ name: 'summary', title: 'Ringkasan', type: 'text', rows: 3 }),
    defineField({ name: 'detail', title: 'Detail', type: 'text', rows: 5 }),
    defineField({ name: 'order', title: 'Urutan', type: 'number', validation: (Rule) => Rule.integer() }),
  ],
});
