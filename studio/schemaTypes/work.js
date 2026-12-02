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

function validateVideoUrl(value) {
  if (!value) return true;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    const trustedDomains = ['youtube.com', 'youtu.be', 'tiktok.com', 'instagram.com'];
    const isTrustedDomain = trustedDomains.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
    );

    return url.protocol === 'https:' && isTrustedDomain
      ? true
      : 'Gunakan URL HTTPS dari YouTube, TikTok, atau Instagram.';
  } catch {
    return 'Masukkan URL HTTPS yang valid dari YouTube, TikTok, atau Instagram.';
  }
}

export default defineType({
  name: 'work',
  title: 'Karya',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Judul', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      to: [{ type: 'workCategory' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'year', title: 'Tahun', type: 'number', validation: (Rule) => Rule.integer() }),
    defineField({ name: 'role', title: 'Peran', type: 'string' }),
    defineField({ name: 'description', title: 'Deskripsi', type: 'text', rows: 5 }),
    imageField('coverImage', 'Sampul', 'Gambar sampul; alt text wajib.', true),
    defineField({
      name: 'gallery',
      title: 'Galeri',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'galleryImage',
          title: 'Gambar',
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'videoUrl',
      title: 'URL Video',
      type: 'string',
      validation: (Rule) => Rule.custom(validateVideoUrl),
    }),
    defineField({
      name: 'evidence',
      title: 'Bukti',
      type: 'object',
      fields: [
        defineField({ name: 'caption', title: 'Keterangan', type: 'text', rows: 3 }),
        defineField({ name: 'metric', title: 'Metrik', type: 'string' }),
        imageField('image', 'Gambar Bukti', 'Gambar bukti opsional; alt text wajib.'),
        defineField({
          name: 'url',
          title: 'URL Bukti',
          type: 'string',
          validation: (Rule) => Rule.uri({ scheme: ['https', 'mailto', 'tel'] }),
        }),
      ],
    }),
  ],
});
