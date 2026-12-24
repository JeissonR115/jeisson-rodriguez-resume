import { mkdir, readFile, writeFile } from 'node:fs/promises';

const profileUrl = new URL('../src/data/profile.json', import.meta.url);
const outputDirectory = new URL('../public/certificates/', import.meta.url);
const profile = JSON.parse(await readFile(profileUrl, 'utf8'));

await mkdir(outputDirectory, { recursive: true });

for (const certification of profile.certifications) {
    if (!/^[a-z0-9-]+$/.test(certification.id)) {
        throw new Error(`Invalid certification id: ${certification.id}`);
    }

    if (!/^[\w-]+$/.test(certification.driveFileId)) {
        throw new Error(`Invalid Google Drive file id for ${certification.id}`);
    }

    const thumbnailUrl = new URL('https://drive.google.com/thumbnail');
    thumbnailUrl.searchParams.set('id', certification.driveFileId);
    thumbnailUrl.searchParams.set('sz', 'w640');

    const response = await fetch(thumbnailUrl, {
        signal: AbortSignal.timeout(30_000),
    });

    if (!response.ok) {
        throw new Error(
            `Could not download thumbnail for ${certification.id}: HTTP ${response.status}`,
        );
    }

    const contentType = response.headers.get('content-type')?.split(';', 1)[0];
    if (contentType !== 'image/png') {
        throw new Error(
            `Expected a PNG thumbnail for ${certification.id}, received ${contentType ?? 'unknown content type'}`,
        );
    }

    const image = Buffer.from(await response.arrayBuffer());
    if (image.length === 0) {
        throw new Error(`The thumbnail for ${certification.id} is empty`);
    }

    const outputUrl = new URL(`${certification.id}.png`, outputDirectory);
    await writeFile(outputUrl, image);
    console.log(`Updated ${outputUrl.pathname} (${image.length} bytes)`);
}
