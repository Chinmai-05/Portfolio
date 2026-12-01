import fs from 'fs';
import path from 'path';
import { z } from 'zod';
import {
  siteSchema,
  projectSchema,
  videoSchema,
  skillsSchema,
  experienceSchema,
  contactSchema,
} from '../src/lib/schemas';

const rootDir = process.cwd();
const contentDir = path.join(rootDir, 'content');

function validateFile<T>(
  filename: string,
  schema: z.ZodSchema<T>
): { success: boolean; errors?: string[] } {
  const filePath = path.join(contentDir, filename);
  if (!fs.existsSync(filePath)) {
    return {
      success: false,
      errors: [`File not found: ${filePath}`],
    };
  }

  let rawData: unknown;
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    rawData = JSON.parse(fileContent);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      errors: [`Failed to parse JSON in ${filename}: ${msg}`],
    };
  }

  const result = schema.safeParse(rawData);
  if (!result.success) {
    const formattedErrors = result.error.errors.map((issue) => {
      const fieldPath = issue.path.join('.') || 'root';
      return `[${filename}] Field "${fieldPath}": ${issue.message}`;
    });
    return { success: false, errors: formattedErrors };
  }

  return { success: true };
}

function main() {
  console.log('🔍 Validating portfolio content files in /content...\n');

  const validations: [string, z.ZodSchema<any>][] = [
    ['site.json', siteSchema],
    ['projects.json', z.array(projectSchema)],
    ['videos.json', z.array(videoSchema)],
    ['skills.json', skillsSchema],
    ['experience.json', experienceSchema],
    ['contact.json', contactSchema],
  ];

  let totalErrors = 0;

  for (const [file, schema] of validations) {
    const outcome = validateFile(file, schema);
    if (!outcome.success) {
      console.error(`❌ Validation FAILED for ${file}:`);
      outcome.errors?.forEach((e) => console.error(`   - ${e}`));
      totalErrors += outcome.errors?.length || 1;
    } else {
      console.log(`✅ ${file} passed validation.`);
    }
  }

  if (totalErrors > 0) {
    console.error(`\n❌ Content validation failed with ${totalErrors} issue(s). Aborting build.`);
    process.exit(1);
  } else {
    console.log('\n✨ All content files are valid and production-ready!\n');
  }
}

main();
