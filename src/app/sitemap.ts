import { MetadataRoute } from 'next';
import { REFERENCES } from '@/data/references';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://www.asbsquash.co.kr'; // Official production domain

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        {
            url: `${baseUrl}/company`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/products`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/technology`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/references`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/news`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.5,
        },
    ];

    const referenceRoutes: MetadataRoute.Sitemap = REFERENCES.map((project) => ({
        url: `${baseUrl}/references/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    // 제품 상세 페이지 (app/products/[slug]/page.tsx 의 제품)
    const productRoutes: MetadataRoute.Sitemap = [
        "asb-system40",
        "asb-system100",
        "asb-glasscourt",
        "asb-gamecourt",
        "asb-outdoorsquashcourt",
        "asb-rainbowcourt",
    ].map((slug) => ({
        url: `${baseUrl}/products/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    return [...staticRoutes, ...productRoutes, ...referenceRoutes];
}
