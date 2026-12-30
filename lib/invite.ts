import { LESSONS } from '@/lib/content';

// Lessons run Mon, Wed and Fri, 9:00-9:45 AM PST (UTC-8), so together they are one repeating event.
export const startOf = (lesson: number) => new Date(Date.UTC(2027, 0, 4 + lesson * 2, 17));
const endOf = (lesson: number) => new Date(startOf(lesson).getTime() + 45 * 60_000);

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, '');
const escape = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');

// iCalendar lines may be at most 75 bytes; longer ones continue on a line that starts with a space.
function fold(line: string) {
  let out = '';
  let size = 0;
  for (const char of line) {
    const bytes = Buffer.byteLength(char);
    if (size + bytes > 75) { out += '\r\n '; size = 1; }
    out += char;
    size += bytes;
  }
  return out;
}

type Invite = { to: string; from: string; zoomUrls: string[] };

export function buildInvite({ to, from, zoomUrls }: Invite) {
  const event = (when: string[], title: string, location: string, description: string) => [
    'BEGIN:VEVENT',
    'UID:claude-mastery-2027@agenticaiinstitute.ai', // fixed, so a later invite updates this one
    'SEQUENCE:0', // raise when resending a corrected invite
    `DTSTAMP:${stamp(new Date())}`,
    ...when,
    `SUMMARY:${escape(title)}`,
    `DESCRIPTION:${escape(description)}`,
    `LOCATION:${escape(location)}`,
    `ORGANIZER;CN=Agentic AI Institute:mailto:${from}`,
    `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${to}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
  ];
  const times = (i: number) => [`DTSTART:${stamp(startOf(i))}`, `DTEND:${stamp(endOf(i))}`];
  const allLinks = LESSONS.map((l, i) => `${l.day}: ${l.title}\nJoin on Zoom: ${zoomUrls[i]}`).join('\n\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Agentic AI Institute//Claude Mastery 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    // The series lists every link, for calendar apps that ignore the per-day details below.
    ...event([...times(0), `RRULE:FREQ=DAILY;INTERVAL=2;COUNT=${LESSONS.length}`],
      'Claude Mastery 2027: Live Lesson', 'Zoom (links in the description)', allLinks),
    // Each day then gets its own title and link.
    ...LESSONS.flatMap((l, i) => event([`RECURRENCE-ID:${stamp(startOf(i))}`, ...times(i)],
      l.title, zoomUrls[i], `Join on Zoom: ${zoomUrls[i]}`)),
    'END:VCALENDAR',
    '',
  ].map(fold).join('\r\n');
}

export function googleCalendarUrl(lesson: number, zoomUrl: string) {
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE',
    text: LESSONS[lesson].title,
    dates: `${stamp(startOf(lesson))}/${stamp(endOf(lesson))}`,
    location: zoomUrl,
    details: `Join on Zoom: ${zoomUrl}`,
  })}`;
}
