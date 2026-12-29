import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const rootDirectory = path.join(process.cwd(), 'content', 'projects')

// Listed first, in this order. The rest follow by date.
const FEATURED_SLUGS = [
    'a-linkgenie-website',
    'c-fitmycv',
    'b-payfari',
    'gifdrop',
    'jarvis',
    'invoicey',
    'analytika',
    'utashi',
    'domainflex',
    'f-10x',
    'subit'
]

const rank = (slug: string) => {
    const i = FEATURED_SLUGS.indexOf(slug)
    return i < 0 ? FEATURED_SLUGS.length : i
}

export type Project = {
    metadata: ProjectMetadata
    content: string
}

export type ProjectMetadata = {
    title?: string
    // One line for lists; `summary` is the longer version for the page and search.
    tagline?: string
    summary?: string
    image?: string
    author?: string
    publishedAt?: string
    url?: string
    repo?: string
    slug: string
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {

    const filePath = path.join(rootDirectory, `${slug}.mdx`)
    const fileContent = fs.readFileSync(filePath, { encoding: 'utf8' })
    const { data, content } = matter(fileContent)
    return { metadata: { ...data, slug }, content }

}

export async function getProjects(limit?: number): Promise<ProjectMetadata[]> {
    const files = fs.readdirSync(rootDirectory).filter(file => file.endsWith('.mdx'))

    const projects = files
        .map(file => getProjectMetadata(file))
        .sort(
            (a, b) =>
                rank(a.slug) - rank(b.slug) ||
                new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime()
        )

    if (limit) {
        return projects.slice(0, limit)
    }

    return projects
}

export function getProjectMetadata(filepath: string): ProjectMetadata {
    const slug = filepath.replace(/\.mdx$/, '')
    const filePath = path.join(rootDirectory, filepath)
    const fileContent = fs.readFileSync(filePath, { encoding: 'utf8' })
    const { data } = matter(fileContent)
    return { ...data, slug }
}
