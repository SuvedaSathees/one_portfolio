const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const videoPath = 'video.mp4';
const outputDir = path.join(__dirname, 'public', 'sequence');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Clear the directory
fs.readdirSync(outputDir).forEach(f => fs.unlinkSync(path.join(outputDir, f)));

console.log(`Using ffmpeg at ${ffmpeg}`);
console.log('Extracting frames to webp...');

try {
  // Use lanczos scaling to upscale to 1080p width (1920px) and use high quality (q:v 95)
  execSync(`"${ffmpeg}" -i "${videoPath}" -vcodec libwebp -r 24 -vf scale=1920:-1:flags=lanczos -q:v 95 "${path.join(outputDir, 'frame_%04d.webp')}"`, { stdio: 'inherit' });
  
  const frames = fs.readdirSync(outputDir).filter(f => f.endsWith('.webp'));
  console.log(`Total frames generated: ${frames.length}`);
  
  fs.writeFileSync(
    path.join(__dirname, 'src', 'frameCount.json'), 
    JSON.stringify({ count: frames.length })
  );
  console.log('Saved frame count to src/frameCount.json');
} catch (e) {
  console.error('Error extracting frames:', e.message);
}
