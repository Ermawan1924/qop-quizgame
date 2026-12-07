import './globals.css';
import MusicPlayer from './MusicPlayer';
export const metadata = { title: 'QuizRoom', description: 'Live quizzes for the office' };
export default function RootLayout({ children }) {
  return (<html lang="en"><body><div className="bgfx" aria-hidden="true"><span>▲</span><span>◆</span><span>●</span><span>■</span></div>{children}<MusicPlayer /></body></html>);
}
