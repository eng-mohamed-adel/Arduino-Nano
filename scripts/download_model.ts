import fs from 'fs';
import path from 'path';
import https from 'https';

const fileId = '1BU7ykS8OLnoOCUdJkdZVdSH7yWGdRK3y';
const destDir = path.join(process.cwd(), 'public', 'models');
const destPath = path.join(destDir, 'arduino_nano.glb');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

console.log(`Downloading from ${downloadUrl} to ${destPath}...`);

https.get(downloadUrl, (res) => {
  if (res.statusCode === 302 || res.statusCode === 303) {
    const redirectUrl = res.headers.location;
    console.log(`Redirecting to ${redirectUrl}...`);
    if (redirectUrl) {
        https.get(redirectUrl, (res2) => {
            const file = fs.createWriteStream(destPath);
            res2.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log('Download completed.');
            });
        });
    }
  } else {
    const file = fs.createWriteStream(destPath);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download completed.');
    });
  }
}).on('error', (err) => {
  console.error('Error downloading file:', err);
  process.exit(1);
});
