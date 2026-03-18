/**
 * Vite plugin: Portfolio Image Manager
 *
 * On every save of src/content/projects/{slug}/index.mdoc:
 *  1. Deletes image files in public/images/projects/{slug}/ that are no longer
 *     referenced in the content (orphan cleanup).
 *  2. Renames content images that don't follow the "{slug}-img-NN" convention
 *     and updates the references inside the .mdoc file.
 *
 * Only runs in dev mode (`apply: 'serve'`).
 */

import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXTENSIONS = /\.(png|jpg|jpeg|gif|svg|webp|avif)$/i;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function imageManagerPlugin(): any {
  // Tracks .mdoc files we wrote ourselves so we don't re-process them.
  const writingFiles = new Set<string>();

  return {
    name: 'portfolio-image-manager',
    apply: 'serve',

    configureServer(server) {
      // Ensure Vite watches project content files.
      server.watcher.add('src/content/projects/**/*.mdoc');

      server.watcher.on('change', async (filePath: string) => {
        const normalized = filePath.replace(/\\/g, '/');

        if (
          !normalized.includes('/src/content/projects/') ||
          !normalized.endsWith('/index.mdoc')
        ) {
          return;
        }

        if (writingFiles.has(normalized)) return;

        const match = normalized.match(
          /\/src\/content\/projects\/([^/]+)\/index\.mdoc$/
        );
        if (!match) return;

        const slug = match[1];

        // Small delay: Keystatic writes images before the .mdoc, but give it
        // a moment to finish flushing everything to disk.
        await new Promise((resolve) => setTimeout(resolve, 400));

        await processProjectImages(slug, filePath, normalized, writingFiles);
      });
    },
  };
}

export async function processProjectImages(
  slug: string,
  mdocPath: string,
  normalizedPath: string,
  writingFiles: Set<string>
): Promise<void> {
  const imgDir = path.join(
    process.cwd(),
    'public',
    'images',
    'projects',
    slug
  );

  if (!fs.existsSync(imgDir)) return;

  const content = fs.readFileSync(mdocPath, 'utf-8');

  // ── 1. Collect content image references (in order of first appearance) ──────
  const imgPattern = new RegExp(
    `!\\[[^\\]]*\\]\\(/images/projects/${slug}/([^)\\s]+)\\)`,
    'g'
  );

  const orderedContentImages: string[] = []; // unique filenames, in order
  const seenImages = new Set<string>();

  for (const m of content.matchAll(imgPattern)) {
    const filename = decodeURIComponent(m[1]);
    if (!seenImages.has(filename)) {
      orderedContentImages.push(filename);
      seenImages.add(filename);
    }
  }

  // ── 2. Find featuredImage (keep it, never rename/delete) ────────────────────
  const featuredMatch = content.match(
    /^featuredImage:\s*\/images\/projects\/[^/\n]+\/([^\n]+)/m
  );
  const featuredFile = featuredMatch ? featuredMatch[1].trim() : null;

  // ── 3. Delete orphaned images ───────────────────────────────────────────────
  const allReferenced = new Set(orderedContentImages);
  if (featuredFile) allReferenced.add(featuredFile);

  const allDirFiles = fs
    .readdirSync(imgDir)
    .filter((f: string) => IMAGE_EXTENSIONS.test(f));

  for (const file of allDirFiles) {
    if (!allReferenced.has(file)) {
      fs.unlinkSync(path.join(imgDir, file));
      console.log(`[image-manager] 🗑  Deleted orphan: ${slug}/${file}`);
    }
  }

  // ── 4. Rename images that don't follow the "{slug}-img-NN" convention ───────
  const conventionPattern = new RegExp(`^${slug}-img-(\\d+)\\.[a-z]+$`);

  const toRename = orderedContentImages.filter(
    (f) => !conventionPattern.test(f)
  );

  if (toRename.length === 0) return; // nothing to rename

  // Collect already-assigned sequential numbers to avoid collisions.
  const usedNums = new Set<number>();
  for (const file of fs.readdirSync(imgDir)) {
    const m = conventionPattern.exec(file);
    if (m) usedNums.add(parseInt(m[1], 10));
  }

  const renameMap = new Map<string, string>(); // oldName → newName
  let counter = 1;

  for (const oldName of toRename) {
    while (usedNums.has(counter)) counter++;
    const ext = path.extname(oldName).toLowerCase();
    const newName = `${slug}-img-${String(counter).padStart(2, '0')}${ext}`;
    renameMap.set(oldName, newName);
    usedNums.add(counter);
    counter++;
  }

  // Rename files on disk.
  for (const [oldName, newName] of renameMap) {
    const oldPath = path.join(imgDir, oldName);
    const newPath = path.join(imgDir, newName);
    if (fs.existsSync(oldPath) && !fs.existsSync(newPath)) {
      fs.renameSync(oldPath, newPath);
      console.log(
        `[image-manager] ✏️  Renamed: ${slug}/${oldName} → ${newName}`
      );
    }
  }

  // ── 5. Update .mdoc references ──────────────────────────────────────────────
  let updated = content;
  const base = `/images/projects/${slug}/`;

  for (const [oldName, newName] of renameMap) {
    const encodedOld = encodeURIComponent(oldName);
    const encodedNew = encodeURIComponent(newName);
    // Replace both plain and URL-encoded variants.
    updated = updated
      .split(base + oldName)
      .join(base + newName)
      .split(base + encodedOld)
      .join(base + encodedNew);
  }

  if (updated !== content) {
    writingFiles.add(normalizedPath);
    fs.writeFileSync(mdocPath, updated, 'utf-8');
    // Remove from the guard set after the watcher has a chance to fire and ignore it.
    setTimeout(() => writingFiles.delete(normalizedPath), 2000);
    console.log(`[image-manager] 📝 Updated references in: index.mdoc (${slug})`);
  }
}
