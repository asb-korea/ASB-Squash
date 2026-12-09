import { Metadata } from "next"
import { notFound } from "next/navigation"
import { REFERENCES, ProjectReference } from "@/data/references"
import ReferenceDetailClient from "@/components/ReferenceDetailClient"

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const params = await props.params;
    const project = REFERENCES.find((p: ProjectReference) => p.slug === params.slug)

    if (!project) return { title: "Project Not Found" }

    const description = project.description && project.description.length > 0 
        ? project.description[0].substring(0, 150) + "..." 
        : `시공 사례: ${project.title} - ${project.location}`;

    const title = `${project.title} | ASB Squash 시공 실적`
    // 사진 대신 로고(SVG)를 쓰는 사례는 카카오톡 등에서 미리보기가 안 나와서 PNG 로고로 바꿔 보냅니다.
    const shareImage = project.image.endsWith(".svg") ? "/ASB-1024x1024.png" : project.image

    return {
        title,
        description: description,
        alternates: { canonical: `/references/${project.slug}` },
        openGraph: {
            title,
            description: description,
            url: `https://www.asbsquash.co.kr/references/${project.slug}`,
            images: [shareImage],
        },
    }
}

export function generateStaticParams() {
    return REFERENCES.map((project: ProjectReference) => ({
        slug: project.slug,
    }))
}

export default async function ReferenceDetailPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const projectIndex = REFERENCES.findIndex((p: ProjectReference) => p.slug === params.slug)

    if (projectIndex === -1) {
        notFound()
    }

    const project = REFERENCES[projectIndex]
    const prevProject = projectIndex > 0 ? REFERENCES[projectIndex - 1] : null
    const nextProject = projectIndex < REFERENCES.length - 1 ? REFERENCES[projectIndex + 1] : null

    return (
        <ReferenceDetailClient
            project={project}
            prevSlug={prevProject ? prevProject.slug : "#"}
            nextSlug={nextProject ? nextProject.slug : "#"}
        />
    )
}
