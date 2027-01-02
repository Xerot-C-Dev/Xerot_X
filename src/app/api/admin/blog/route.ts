import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const posts = dbStore.getBlogPosts();
  return NextResponse.json({ posts }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const post = await request.json();
    const title = typeof post?.title === 'string' ? post.title.trim() : '';
    const rawSlug = typeof post?.slug === 'string' && post.slug.trim()
      ? post.slug
      : title;
    const slug = rawSlug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    if (!title || !slug) {
      return NextResponse.json({ error: 'Title and a valid slug are required' }, { status: 400 });
    }

    const normalized = {
      id: typeof post.id === 'string' && post.id.trim() ? post.id.trim() : `post-${Date.now()}`,
      title,
      slug,
      excerpt: typeof post.excerpt === 'string' ? post.excerpt.trim() : '',
      content: typeof post.content === 'string' ? post.content : '',
      category: typeof post.category === 'string' && post.category.trim() ? post.category.trim() : 'Web Security',
      author: typeof post.author === 'string' && post.author.trim() ? post.author.trim() : 'ZenX Research Team',
      readTime: typeof post.readTime === 'string' && post.readTime.trim() ? post.readTime.trim() : '5 min read',
      publishedAt:
        typeof post.publishedAt === 'string' && post.publishedAt.trim()
          ? post.publishedAt.trim()
          : new Date().toISOString().split('T')[0],
      tags: Array.isArray(post.tags)
        ? post.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
        : typeof post.tags === 'string'
        ? post.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
        : [],
      featured: Boolean(post.featured),
      published: post.published !== false,
    };

    const saved = dbStore.saveBlogPost(normalized);
    return NextResponse.json({ success: true, post: saved });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save blog post' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    const success = dbStore.deleteBlogPost(id);
    return NextResponse.json({ success });
  } catch (err) {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
