import { defineArrayMember, defineField, defineType } from 'sanity';

const imageField = (name, title, description, required = false) => defineField({
  name,
  title,
  type: 'image',
  description,
  options: { hotspot: true },
  ...(required ? { validation: (Rule) => Rule.required() } : {}),
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
});

export default defineType({
  name: 'siteSettings',
  title: 'Pengaturan Situs',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nama', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'role', title: 'Peran', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    imageField('heroImage', 'Gambar Hero', 'Gambar utama situs; alt text wajib.', true),
    defineField({
      name: 'shortBio',
      title: 'Bio Singkat',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({ name: 'longBio', title: 'Bio Lengkap', type: 'text', rows: 6 }),
    defineField({
      name: 'cvFile',
      title: 'File Resume / CV (PDF)',
      type: 'file',
      options: { accept: '.pdf' },
    }),
    defineField({
      name: 'cvUrl',
      title: 'URL Cadangan Resume / CV',
      type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['https'] }),
    }),
    imageField('profilePhoto', 'Foto Profil', 'Foto profil; alt text wajib.'),
    imageField('coverUpPhoto', 'Foto Cover-Up', 'Foto lapisan cover-up; alt text wajib.'),
    defineField({ name: 'cardName', title: 'Nama di Kartu', type: 'string' }),
    defineField({ name: 'cardRole', title: 'Peran di Kartu', type: 'string' }),
    defineField({ name: 'cardBatch', title: 'Angkatan di Kartu', type: 'string' }),
    defineField({
      name: 'cardQrUrl',
      title: 'URL QR Kartu',
      type: 'string',
      validation: (Rule) => Rule.uri({ scheme: ['https'] }),
    }),
    imageField(
      'cardImage',
      'Gambar Kartu',
      'Opsional. Rasio 54:86, format .webp atau .png, maksimal 300 KB.',
    ),
    imageField(
      'strapImage',
      'Gambar Tali',
      'Opsional. Opsi B bentang penuh 120 × 4320 px, rasio 36:1, format .webp atau .png, maksimal 300 KB.',
    ),
    defineField({ name: 'email', title: 'Email', type: 'string', validation: (Rule) => Rule.email() }),
    defineField({
      name: 'socialLinks',
      title: 'Tautan Sosial',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'socialLink',
          title: 'Tautan',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'string',
              validation: (Rule) =>
                Rule.required().uri({ scheme: ['https', 'mailto', 'tel'] }),
            }),
          ],
        }),
      ],
    }),
    imageField('ogImage', 'Gambar Open Graph', 'Ukuran rekomendasi 1200 × 630 px.'),
  ],
});
