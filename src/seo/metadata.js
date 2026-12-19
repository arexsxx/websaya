import { detailProjects } from '../data/detailproject.js';
import { projects } from '../data/projects.js';

export const site = {
  url: 'https://ervinkhoirus.vercel.app',
  name: 'Ervin Khoirus',
  fullName: "Ervin Khoirus Syifa' Uddin",
  title: 'Ervin Khoirus | UI/UX Designer, Web & Mobile Developer',
  description: 'Portofolio Ervin Khoirus: desain UI/UX, pengembangan website, dan aplikasi mobile. Lihat studi kasus proyek klien dan kompetisi serta profil saya.',
  image: '/assets/seo/portfolio.png',
  profiles: [
    'https://linkedin.com/in/ervin-khoirus',
    'https://dribbble.com/ervinkhoirus',
    'https://instagram.com/omcipakproject',
    'https://github.com/arexsxx',
  ],
};

export function normalizeSiteUrl(value = site.url) {
  const url = new URL(value || site.url);
  if (url.protocol !== 'https:') throw new Error('VITE_SITE_URL harus berupa URL HTTPS.');
  if (url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('VITE_SITE_URL harus berupa domain utama tanpa path, query, atau hash.');
  }
  return url.origin;
}

export const pagePaths = ['/', '/about', ...detailProjects.map(project => `/project/${project.id}`)];

export function getPageMetadata(pathname, baseUrl = site.url) {
  const origin = normalizeSiteUrl(baseUrl);
  const path = pathname.replace(/\/+$/, '') || '/';
  const match = path.match(/^\/project\/([^/]+)$/i);
  const project = match && detailProjects.find(item => item.id === match[1]);
  const about = path.toLowerCase() === '/about';
  const home = path === '/';
  const notFound = !home && !about && !project;
  const canonicalPath = home ? '/' : about ? '/about' : project ? `/project/${project.id}` : null;
  const card = project && projects.find(item => item.link === canonicalPath);
  const title = home ? site.title : about ? `Tentang Ervin Khoirus | UI/UX, Web & Mobile` : project ? `${project.title} | Ervin Khoirus` : `Halaman tidak ditemukan | Ervin Khoirus`;
  const description = home ? site.description : about
    ? 'Kenali Ervin Khoirus, lulusan Informatika dengan pengalaman desain UI/UX, pengembangan website, dan aplikasi mobile. Lihat keahlian, penghargaan, dan CV.'
    : project ? `${card?.description || project.overview} Peran: ${project.role}.` : 'Halaman ini tidak tersedia. Kembali ke beranda atau lihat studi kasus proyek Ervin Khoirus.';
  const imagePath = project ? `/assets/seo/${project.id}.png` : site.image;
  const canonical = canonicalPath ? `${origin}${canonicalPath}` : null;
  const person = {
    '@type': 'Person', '@id': `${origin}/#person`, name: site.fullName,
    url: `${origin}/about`, image: `${origin}/assets/images/me.webp`,
    jobTitle: 'UI/UX Designer, Web & Mobile Developer',
    sameAs: site.profiles,
  };
  const schema = notFound ? null : {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: site.name, inLanguage: 'id-ID', publisher: { '@id': person['@id'] } },
      {
        '@type': about ? 'ProfilePage' : home ? 'CollectionPage' : 'WebPage',
        '@id': `${canonical}#webpage`, url: canonical, name: title, description,
        inLanguage: 'id-ID', isPartOf: { '@id': `${origin}/#website` },
        mainEntity: about ? { '@id': person['@id'] } : project ? {
          '@type': 'CreativeWork', name: project.title, description: project.overview,
          image: `${origin}${imagePath}`, creator: { '@id': person['@id'] },
        } : {
          '@type': 'ItemList', itemListElement: projects.map((item, index) => ({
            '@type': 'ListItem', position: index + 1, name: item.title, url: `${origin}${item.link}`,
          })),
        },
      },
      ...(!home ? [{ '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: about ? 'Tentang saya' : card?.title || project.title, item: canonical },
      ] }] : []),
    ],
  };
  return { title, description, canonical, image: `${origin}${imagePath}`, imageAlt: project ? `Studi kasus ${project.title} oleh Ervin Khoirus` : 'Portofolio Ervin Khoirus, UI/UX Designer, Web & Mobile Developer', notFound, schema };
}

export function getHeadTags(page) {
  return [
    { tag: 'title', text: page.title },
    { tag: 'meta', attrs: { name: 'description', content: page.description } },
    { tag: 'meta', attrs: { name: 'author', content: site.fullName } },
    { tag: 'meta', attrs: { name: 'robots', content: page.notFound ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
    ...(page.canonical ? [{ tag: 'link', attrs: { rel: 'canonical', href: page.canonical } }] : []),
    ...Object.entries({
      'og:type': 'website', 'og:site_name': site.name, 'og:locale': 'id_ID',
      'og:title': page.title, 'og:description': page.description,
      ...(page.canonical ? { 'og:url': page.canonical } : {}),
      'og:image': page.image, 'og:image:type': 'image/png',
      'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': page.imageAlt,
    }).map(([property, content]) => ({ tag: 'meta', attrs: { property, content } })),
    ...Object.entries({ 'twitter:card': 'summary_large_image', 'twitter:title': page.title,
      'twitter:description': page.description, 'twitter:image': page.image, 'twitter:image:alt': page.imageAlt,
    }).map(([name, content]) => ({ tag: 'meta', attrs: { name, content } })),
    ...(page.schema ? [{ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(page.schema).replace(/</g, '\\u003c') }] : []),
  ];
}

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function renderHeadTags(page) {
  return getHeadTags(page).map(({ tag, attrs = {}, text = '' }) => {
    const attributes = Object.entries({ ...attrs, 'data-seo': '' }).map(([key, value]) => `${key}="${escapeHtml(value)}"`).join(' ');
    if (tag === 'meta' || tag === 'link') return `<${tag} ${attributes}>`;
    return `<${tag} ${attributes}>${tag === 'script' ? text : escapeHtml(text)}</${tag}>`;
  }).join('\n    ');
}
