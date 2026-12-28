export const ROLES = ['Product Manager', 'Senior / Lead PM', 'AI / ML PM', 'Student / Career switcher', 'Other'] as const;

export type Registration = { full_name: string; email: string; role: (typeof ROLES)[number] };

export function parseRegistration(body: unknown): { data: Registration } | { error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const full_name = typeof b.fullName === 'string' ? b.fullName.trim() : '';
  const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
  const role = ROLES.find((r) => r === b.role);

  if (!full_name || full_name.length > 120) return { error: 'Please enter your name (up to 120 characters).' };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email.' };
  if (!role) return { error: 'Please pick your current role.' };
  return { data: { full_name, email, role } };
}
