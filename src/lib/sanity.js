import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { portfolioData } from '../data/portfolioData';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID?.trim();
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2026-12-02',
      useCdn: true,
    })
  : null;

const imageBuilder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlFor(source) {
  if (!imageBuilder) {
    throw new Error('Set VITE_SANITY_PROJECT_ID before building Sanity image URLs.');
  }

  return imageBuilder.image(source);
}

const portfolioQuery = `{
  "settings": *[_id == "siteSettings"][0]{
    name,
    role,
    tagline,
    shortBio,
    longBio,
    email,
    socialLinks[]{_key, label, url},
    heroImage{alt, asset},
    profilePhoto{alt, asset},
    coverUpPhoto{alt, asset},
    cardName,
    cardRole,
    cardBatch,
    cardQrUrl,
    cardImage{alt, asset},
    strapImage{alt, asset},
    ogImage{alt, asset}
  },
  "roadmapItems": *[_type == "roadmapItem"] | order(order asc){
    _id, type, period, title, institution, summary, detail, order
  },
  "categories": *[_type == "workCategory"] | order(order asc){
    _id, title, "slug": slug.current, description, order
  },
  "works": *[_type == "work"] | order(year desc, title asc){
    _id,
    title,
    "category": category->{title, "slug": slug.current},
    year,
    role,
    description,
    coverImage{alt, asset},
    gallery[]{_key, alt, asset},
    videoUrl,
    evidence{caption, metric, image{alt, asset}, url}
  },
  "gallery": *[_type == "galleryPhoto"] | order(order asc){
    _id, order, image{alt, asset}
  }
}`;

function mapImage(image) {
  if (!image?.asset) return null;
  return { src: urlFor(image).url(), alt: image.alt || '' };
}

function getAllowedLink(value) {
  if (typeof value !== 'string') return '';

  try {
    const url = new URL(value);
    return ['https:', 'mailto:', 'tel:'].includes(url.protocol)
      && !url.username
      && !url.password
      ? value
      : '';
  } catch {
    return '';
  }
}

function getChannelType(label, href) {
  const value = `${label} ${href}`.toLowerCase();
  if (value.includes('mailto:') || value.includes('email')) return 'email';
  if (value.includes('tel:') || value.includes('phone')) return 'phone';
  if (value.includes('instagram')) return 'instagram';
  if (value.includes('linkedin')) return 'linkedin';
  if (value.includes('github')) return 'github';
  if (value.includes('youtube')) return 'youtube';
  return 'website';
}

function mapSocialLinks(settings) {
  const channels = [];
  const email = settings?.email?.trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    channels.push({
      type: 'email',
      label: 'Email',
      value: email,
      href: `mailto:${email}`
    });
  }

  (settings?.socialLinks || []).forEach(({ label, url }) => {
    const href = getAllowedLink(url);
    if (!label || !href) return;
    channels.push({ type: getChannelType(label, href), label, value: url, href });
  });
  return channels;
}

function mapPortfolioData(result) {
  const {
    settings,
    roadmapItems = [],
    categories = [],
    works = [],
    gallery = []
  } = result;

  if (!settings && !roadmapItems.length && !categories.length && !works.length && !gallery.length) {
    return portfolioData;
  }

  const heroImage = mapImage(settings?.heroImage);
  const profileImage = mapImage(settings?.profilePhoto);
  const coverUpImage = mapImage(settings?.coverUpPhoto);
  const cardImage = mapImage(settings?.cardImage);
  const strapImage = mapImage(settings?.strapImage);
  const mappedCategories = categories.map((category) => ({
    id: category.slug || category._id,
    label: category.title
  }));
  const mappedWorks = works.map((work) => {
    const cover = mapImage(work.coverImage);
    return {
      id: work._id,
      category: work.category?.slug || work.category?.title || '',
      title: work.title,
      year: work.year,
      summary: work.description || '',
      detail: work.description || '',
      contribution: work.role || '',
      url: getAllowedLink(work.videoUrl) || getAllowedLink(work.evidence?.url),
      videoUrl: getAllowedLink(work.videoUrl),
      cover,
      image: cover,
      gallery: (work.gallery || []).map(mapImage).filter(Boolean),
      evidence: work.evidence
        ? {
            caption: work.evidence.caption || '',
            metric: work.evidence.metric || '',
            image: mapImage(work.evidence.image),
            url: getAllowedLink(work.evidence.url)
          }
        : null
    };
  });
  const roadmapByType = (type) => roadmapItems
    .filter((item) => item.type === type)
    .map((item) => ({
      id: item._id,
      period: item.period || '',
      title: item.title,
      summary: item.summary || item.institution || '',
      detail: item.detail || ''
    }));
  const channels = mapSocialLinks(settings);

  return {
    ...portfolioData,
    images: {
      ...portfolioData.images,
      hero: heroImage || portfolioData.images.hero,
      profile: profileImage
        ? { ...portfolioData.images.profile, ...profileImage }
        : portfolioData.images.profile,
      profileCover: coverUpImage
        ? { ...portfolioData.images.profileCover, ...coverUpImage }
        : portfolioData.images.profileCover,
      lanyard: profileImage
        ? { ...portfolioData.images.lanyard, ...profileImage }
        : portfolioData.images.lanyard,
      gallery: gallery.map((photo) => mapImage(photo.image)).filter(Boolean)
    },
    hero: settings
      ? {
          ...portfolioData.hero,
          title: settings.name ? `Portofolio ${settings.name}` : portfolioData.hero.title,
          subtitle: settings.tagline || settings.role || portfolioData.hero.subtitle
        }
      : portfolioData.hero,
    profile: settings
      ? {
          ...portfolioData.profile,
          introduction: settings.shortBio || settings.longBio || portfolioData.profile.introduction,
          highlights: [settings.role, settings.cardBatch].filter(Boolean)
        }
      : portfolioData.profile,
    roadmap: {
      ...portfolioData.roadmap,
      education: {
        ...portfolioData.roadmap.education,
        items: roadmapByType('education')
      },
      achievements: {
        ...portfolioData.roadmap.achievements,
        items: roadmapByType('achievement')
      }
    },
    works: {
      ...portfolioData.works,
      categories: mappedCategories,
      items: mappedWorks
    },
    contact: {
      ...portfolioData.contact,
      channels,
      lanyard: {
        ...portfolioData.contact.lanyard,
        name: settings?.cardName || settings?.name || portfolioData.contact.lanyard.name,
        role: settings?.cardRole || settings?.role || portfolioData.contact.lanyard.role,
        note: settings?.cardBatch || portfolioData.contact.lanyard.note,
        cardImage: cardImage?.src || null,
        cardImageAlt: cardImage?.alt || '',
        strapImage: strapImage?.src || null,
        cardQrUrl: getAllowedLink(settings?.cardQrUrl) || ''
      }
    }
  };
}

export async function fetchPortfolioData() {
  if (!sanityClient) return portfolioData;

  try {
    return mapPortfolioData(await sanityClient.fetch(portfolioQuery));
  } catch (error) {
    console.error('Unable to fetch Sanity portfolio data; using local fallback.', error);
    return portfolioData;
  }
}
