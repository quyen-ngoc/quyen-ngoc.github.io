const fs = require('fs');
const https = require('https');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error('Failed ' + url + ' status ' + response.statusCode));
        return;
      }
      response.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function run() {
  // Let's re-download some common core images or icons from iwedding template
  const commonUrls = [
    { url: 'https://cdn.biihappy.com/ziiweb/default/template/644000ba4f8e0c7ddf09c709/6feb64dd6b21012b87a74d5364b37175.jpg', dest: 'images/common/img_1.jpeg' },
    { url: 'https://cdn.biihappy.com/ziiweb/default/template/644000ba4f8e0c7ddf09c709/d22ce318c91e96e35328d63da2364702.jpg', dest: 'images/common/img_2.jpeg' }
  ];

  for (const item of commonUrls) {
    try {
      await download(item.url, item.dest);
      console.log('Re-downloaded:', item.dest);
    } catch (e) {
      console.error('Failed to download:', item.url, e.message);
    }
  }
}
run();
