'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from './hooks';

export default function Join() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [name, setName] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function join(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      const { id } = await api({ action: 'join', pin, name });
      router.push(`/play?pin=${pin}&id=${id}`);
    } catch (x) { setErr(x.message); setBusy(false); }
  }

  return (
    <main className="center">
      <h1 className="logo" aria-label="QuizRoom">
        {[...'QuizRoom'].map((c, i) => <span key={i} aria-hidden="true" className={`lt t${i % 4}`} style={{ animationDelay: `${i * 80}ms` }}>{c}</span>)}
      </h1>
      <form className="panel" onSubmit={join}>
        <input inputMode="numeric" maxLength={6} placeholder="Game PIN" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
        <input maxLength={20} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        {err && <p className="err">{err}</p>}
        <button className="btn" disabled={busy || pin.length < 6 || !name.trim()}>Join game</button>
      </form>
      <a className="muted" href="/host">Host a quiz</a>
    </main>
  );
}
