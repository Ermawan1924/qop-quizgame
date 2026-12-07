'use client';
import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const ref = useRef(null);
  const [on, setOn] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => { setOn(localStorage.getItem('qr-music') !== 'off'); }, []);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    a.volume = 0.35;
    if (!on) { a.pause(); return; }
    const events = ['pointerdown', 'keydown', 'touchstart'];
    function cleanup() { events.forEach((e) => removeEventListener(e, start)); }
    function start(ev) {
      if (ev?.target?.closest?.('.musicbtn')) return;
      a.play().then(cleanup).catch(() => {});
    }
    start();
    events.forEach((e) => addEventListener(e, start));
    return cleanup;
  }, [on]);

  function toggle() {
    const next = !on;
    setOn(next);
    localStorage.setItem('qr-music', next ? 'on' : 'off');
  }

  return (
    <>
      <audio ref={ref} src="/music.mp3" loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="musicbtn" onClick={toggle} aria-pressed={on}>
        {!on ? '♪ Music off' : playing ? '♪ Music on' : '♪ Tap to play'}
      </button>
    </>
  );
}
