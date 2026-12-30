import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://scaflow.dev';
  const routes = [
    '',
    '/docs',
    '/docs/getting-started',
    '/docs/installation',
    '/docs/commands',
    '/docs/configuration',
    '/docs/project-structure',
    '/docs/examples',
    '/docs/troubleshooting',
    '/changelog',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
