/**
 * Newsletter signup for The Weekly Stack.
 *
 * When a provider is chosen, set:
 *   live: true
 *   action: the provider form POST URL
 *   method: 'post'
 *   emailField: the field name the provider expects
 *
 * Until then the form stays on this site and tells the visitor signup is not connected.
 */
export const newsletter = {
  name: 'The Weekly Stack',
  live: false,
  provider: 'PLACEHOLDER',
  action: '',
  method: 'post' as const,
  emailField: 'email',
  placeholderNote:
    'Newsletter signup is not connected yet. No email address is stored.',
};
