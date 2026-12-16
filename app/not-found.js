import Pic from '@/components/Pic';
export const metadata = { title: 'Page not found | TanaDewa Resort Ubud' };
export default function NotFound() {
  return <main className="lost"><Pic name="resort" alt="" sizes="100vw" /><div><h1>This path ends in the forest</h1><p>The page you were looking for isn't here.</p><a className="btn" href="/">Back to the resort</a></div></main>;
}
