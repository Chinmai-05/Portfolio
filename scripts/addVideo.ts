import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { input, select, confirm } from '@inquirer/prompts';
import { videoSchema, VideoItem } from '../src/lib/schemas';

const videosFilePath = path.join(process.cwd(), 'content', 'videos.json');

function detectOrientation(url: string): 'horizontal' | 'vertical' {
  if (url.includes('/shorts/') || url.includes('/reel/') || url.includes('instagram.com/p/')) {
    return 'vertical';
  }
  return 'horizontal';
}

function detectDefaultCategory(url: string): string {
  if (url.includes('/shorts/') || url.includes('/reel/')) {
    return 'Reels/Shorts';
  }
  return 'Client Work';
}

async function main() {
  console.log('\n🎬 --- Add New Video to Portfolio --- \n');

  const url = await input({
    message: 'Video URL (YouTube, YouTube Shorts, Vimeo, Google Drive preview, Instagram, or local /videos/...):',
    validate: (val) => (val.trim().length > 0 ? true : 'Video URL cannot be empty.'),
  });

  const autoOrientation = detectOrientation(url);
  const autoCategory = detectDefaultCategory(url);

  const orientation = await select({
    message: `Video orientation [auto-detected: ${autoOrientation}]:`,
    choices: [
      { name: 'Vertical (9:16 - Reels / Shorts / TikTok)', value: 'vertical' as const },
      { name: 'Horizontal (16:9 - Landscape / Long-form)', value: 'horizontal' as const },
    ],
    default: autoOrientation,
  });

  const title = await input({
    message: 'Video title / project headline:',
    validate: (val) => (val.trim().length > 0 ? true : 'Title is required.'),
  });

  const client = await input({
    message: 'Client or brand name (leave blank if personal/spec work):',
    default: '',
  });

  const category = await select({
    message: 'Category:',
    choices: [
      { name: 'Reels / Shorts', value: 'Reels/Shorts' },
      { name: 'Client Work', value: 'Client Work' },
      { name: 'Motion / VFX', value: 'Motion/VFX' },
      { name: 'Long-form', value: 'Long-form' },
      { name: 'Personal Edits', value: 'Personal Edits' },
      { name: 'Showreel', value: 'Showreel' },
    ],
    default: autoCategory,
  });

  const description = await input({
    message: 'Brief description / creative breakdown:',
    default: '',
  });

  const toolsInput = await input({
    message: 'Software/tools used (comma separated, e.g. Premiere Pro, After Effects):',
    default: 'Premiere Pro, After Effects',
  });
  const tools = toolsInput
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const thumbnail = await input({
    message: 'Custom thumbnail image URL (optional, leave blank for auto YouTube thumb):',
    default: '',
  });

  const featured = await confirm({
    message: 'Mark as featured showcase video?',
    default: false,
  });

  const hasBeforeAfter = await confirm({
    message: 'Does this item have Before/After comparison versions?',
    default: false,
  });

  let beforeUrl = '';
  let afterUrl = '';
  if (hasBeforeAfter) {
    beforeUrl = await input({ message: 'Before video URL / path:' });
    afterUrl = await input({ message: 'After video URL / path:' });
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'video';
  const id = `${slug}-${crypto.randomUUID().slice(0, 8)}`;
  const date = new Date().toISOString().split('T')[0];

  const newVideo: VideoItem = {
    id,
    title,
    client,
    category,
    url,
    thumbnail,
    orientation,
    description,
    tools,
    date,
    featured,
    beforeUrl,
    afterUrl,
  };

  // Validate through Zod
  const validation = videoSchema.safeParse(newVideo);
  if (!validation.success) {
    console.error('\n❌ Video validation failed:', validation.error.format());
    process.exit(1);
  }

  let existingVideos: VideoItem[] = [];
  if (fs.existsSync(videosFilePath)) {
    try {
      existingVideos = JSON.parse(fs.readFileSync(videosFilePath, 'utf-8'));
    } catch {
      existingVideos = [];
    }
  }

  existingVideos.unshift(validation.data);
  fs.writeFileSync(videosFilePath, JSON.stringify(existingVideos, null, 2), 'utf-8');

  console.log(`\n🎉 Successfully added video: "${title}" (ID: ${id}) to content/videos.json!\n`);
}

main().catch((err) => {
  console.error('\n❌ Error adding video:', err);
  process.exit(1);
});
