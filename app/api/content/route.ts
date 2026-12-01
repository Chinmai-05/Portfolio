import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { projectSchema, videoSchema, ProjectItem, VideoItem } from '@/src/lib/schemas';

const contentDir = path.join(process.cwd(), 'content');

export async function POST(req: NextRequest) {
  // Only available in development mode
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json(
      { error: 'Admin file writing is only supported in local development.' },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const { action, type, payload, id } = body;

    if (type === 'project') {
      const filePath = path.join(contentDir, 'projects.json');
      let projects: ProjectItem[] = [];
      if (fs.existsSync(filePath)) {
        projects = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      }

      if (action === 'create' || action === 'update') {
        const validation = projectSchema.safeParse(payload);
        if (!validation.success) {
          return NextResponse.json(
            { error: 'Project validation failed', details: validation.error.format() },
            { status: 400 }
          );
        }

        const validatedProject = validation.data;
        const existingIdx = projects.findIndex((p) => p.id === validatedProject.id);

        if (existingIdx >= 0) {
          projects[existingIdx] = validatedProject;
        } else {
          projects.unshift(validatedProject);
        }

        fs.writeFileSync(filePath, JSON.stringify(projects, null, 2), 'utf-8');
        return NextResponse.json({ success: true, item: validatedProject });
      }

      if (action === 'delete') {
        projects = projects.filter((p) => p.id !== id);
        fs.writeFileSync(filePath, JSON.stringify(projects, null, 2), 'utf-8');
        return NextResponse.json({ success: true, deletedId: id });
      }
    }

    if (type === 'video') {
      const filePath = path.join(contentDir, 'videos.json');
      let videos: VideoItem[] = [];
      if (fs.existsSync(filePath)) {
        videos = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      }

      if (action === 'create' || action === 'update') {
        const validation = videoSchema.safeParse(payload);
        if (!validation.success) {
          return NextResponse.json(
            { error: 'Video validation failed', details: validation.error.format() },
            { status: 400 }
          );
        }

        const validatedVideo = validation.data;
        const existingIdx = videos.findIndex((v) => v.id === validatedVideo.id);

        if (existingIdx >= 0) {
          videos[existingIdx] = validatedVideo;
        } else {
          videos.unshift(validatedVideo);
        }

        fs.writeFileSync(filePath, JSON.stringify(videos, null, 2), 'utf-8');
        return NextResponse.json({ success: true, item: validatedVideo });
      }

      if (action === 'delete') {
        videos = videos.filter((v) => v.id !== id);
        fs.writeFileSync(filePath, JSON.stringify(videos, null, 2), 'utf-8');
        return NextResponse.json({ success: true, deletedId: id });
      }
    }

    return NextResponse.json({ error: 'Invalid action or type specified.' }, { status: 400 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
