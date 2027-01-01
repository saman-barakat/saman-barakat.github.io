// Renders every scene to public/animations/<id>.mp4. Run: npm run render [-- id ...]
// Set REMOTION_BROWSER to a Chrome path if Remotion cannot download its own browser.
import { bundle } from '@remotion/bundler';
import { getCompositions, renderMedia } from '@remotion/renderer';
import { fileURLToPath } from 'node:url';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const browserExecutable = process.env.REMOTION_BROWSER || null;
const serveUrl = await bundle({ entryPoint: here('src/index.ts') });
const wanted = process.argv.slice(2);
for (const composition of await getCompositions(serveUrl, { browserExecutable })) {
  if (wanted.length && !wanted.includes(composition.id)) continue;
  await renderMedia({ composition, serveUrl, browserExecutable, codec: 'h264', crf: 23, pixelFormat: 'yuv420p', colorSpace: 'bt709', imageFormat: 'png', muted: true, outputLocation: here(`../public/animations/${composition.id}.mp4`) });
  console.log(`Rendered ${composition.id}`);
}
