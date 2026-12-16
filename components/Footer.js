import { ADDRESS } from '@/lib/data';
export default function Footer() {
  return <footer><a href="#home" className="brand"><img src="/img/logo-white.webp" width="413" height="178" alt="TanaDewa Resort Ubud, back to top" loading="lazy" /></a>
    <p>{ADDRESS}</p><nav aria-label="Social media"><a href="https://www.instagram.com/tanadewaubud/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/tanadewaubud" target="_blank" rel="noopener">Facebook</a></nav><p className="part">Part of SONO Hotels & Resorts</p></footer>;
}
