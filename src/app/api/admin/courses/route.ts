import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const courses = dbStore.getCourses();
  return NextResponse.json({ courses }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const course = await request.json();
    if (!course.title || !course.slug) {
      return NextResponse.json({ error: 'Title and slug required' }, { status: 400 });
    }
    const saved = dbStore.saveCourse(course);
    return NextResponse.json({ success: true, course: saved });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save course' }, { status: 500 });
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
    const success = dbStore.deleteCourse(id);
    return NextResponse.json({ success });
  } catch (err) {
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
