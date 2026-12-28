'use client';
import { useEffect, useState } from 'react';

export default function ShareButtons() {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);

  return (
    <div className="share-row">
      <button type="button" onClick={() => navigator.clipboard.writeText(url).then(() => setCopied(true))}>
        {copied ? 'Copied' : 'Copy link'}
      </button>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener" aria-label="Share on LinkedIn">in</a>
      <a href={`https://twitter.com/intent/tweet?url=${u}`} target="_blank" rel="noopener" aria-label="Share on X">X</a>
    </div>
  );
}
