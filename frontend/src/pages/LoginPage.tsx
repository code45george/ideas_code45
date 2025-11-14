import { useState } from 'react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      // Placeholder async action (wire to backend or Supabase later)
      await new Promise(r => setTimeout(r, 500));
      setMessage('Check your email for a magic link (placeholder).');
    } catch (err) {
      setMessage('Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-sm">
      <h2 className="text-xl font-medium">Login</h2>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        placeholder="Email"
        className="w-full border px-3 py-2 rounded text-sm bg-white dark:bg-neutral-800"
      />
      <button
        disabled={loading}
        className="bg-brand-500 hover:bg-brand-600 text-white px-3 py-2 rounded text-sm disabled:opacity-50"
      >{loading ? 'Sending…' : 'Send Magic Link'}</button>
      {message && <p className="text-xs text-neutral-600 dark:text-neutral-400">{message}</p>}
    </form>
  );
}
