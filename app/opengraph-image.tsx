import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Claude Mastery 2027 with Mahesh Yadav: three free live lessons, Jan 4, 6 and 8';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const LINES = [
  ['JAN 4', 'Run parallel Claude agents and 10x your output'],
  ['JAN 6', 'Map your track and 90-day certification plan'],
  ['JAN 8', 'The playbook that got 100 students certified'],
];

const asset = async (name: string) =>
  `data:image/png;base64,${(await readFile(path.join(process.cwd(), 'public/assets', name))).toString('base64')}`;

export default async function Image() {
  const [photo, logo] = await Promise.all([asset('mahesh.png'), asset('logo-light.png')]);

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: 'linear-gradient(180deg, #001517 10%, #04275e 75%)', color: '#fff' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 820, padding: '48px 0 48px 56px' }}>
          <img src={logo} width={144} height={64} alt="" />
          <div style={{ display: 'flex', fontSize: 62, marginTop: 30, letterSpacing: -2 }}>Claude Mastery 2027</div>
          <div style={{ display: 'flex', fontSize: 30, color: '#73b0ff' }}>A New Year Resolution Series · Free, live on Zoom</div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 36 }}>
            {LINES.map(([day, text]) => (
              <div key={day} style={{ display: 'flex', alignItems: 'center', marginBottom: 20, fontSize: 27 }}>
                <div style={{ display: 'flex', width: 104, color: '#ff943d', fontSize: 24 }}>{day}</div>
                <div style={{ display: 'flex' }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: 380, justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ display: 'flex', width: 300, height: 320, borderRadius: 24, overflow: 'hidden', background: '#fff' }}>
            <img src={photo} width={300} height={338} alt="" />
          </div>
          <div style={{ display: 'flex', fontSize: 32, marginTop: 22 }}>Mahesh Yadav</div>
          <div style={{ display: 'flex', fontSize: 21, color: '#73b0ff', marginTop: 6 }}>AI Product Leader</div>
          <div style={{ display: 'flex', fontSize: 18, marginTop: 4 }}>Google · Meta · Microsoft · AWS</div>
        </div>
      </div>
    ),
    size,
  );
}
