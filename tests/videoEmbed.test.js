import assert from 'node:assert/strict';
import test from 'node:test';
import { getVideoEmbedUrl } from '../src/lib/videoEmbed.js';

test('maps official YouTube, TikTok, and Instagram URLs to safe embeds', () => {
  assert.equal(
    getVideoEmbedUrl('https://youtu.be/dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
  );
  assert.equal(
    getVideoEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
  );
  assert.equal(
    getVideoEmbedUrl('https://www.tiktok.com/@contoh/video/1234567890123456789'),
    'https://www.tiktok.com/embed/v2/1234567890123456789'
  );
  assert.equal(
    getVideoEmbedUrl('https://www.instagram.com/reel/Contoh_123/'),
    'https://www.instagram.com/reel/Contoh_123/embed/'
  );
});

test('rejects unknown hosts, unsafe schemes, credentials, ports, and malformed IDs', () => {
  assert.equal(getVideoEmbedUrl('https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getVideoEmbedUrl('https://evil.youtube.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getVideoEmbedUrl('https://user:pass@www.youtube.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getVideoEmbedUrl('https://www.youtube.com:8443/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getVideoEmbedUrl('http://www.youtube.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(getVideoEmbedUrl('https://www.youtube.com/watch?v=short'), null);
  assert.equal(getVideoEmbedUrl('javascript:alert(1)'), null);
});
