import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Resort from '@/components/Resort';
import Stay from '@/components/Stay';
import Experiences from '@/components/Experiences';
import Spa from '@/components/Spa';
import Dine from '@/components/Dine';
import Book from '@/components/Book';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
export default function Page() {
  return <><a className="skip" href="#resort">Skip to content</a><Header /><main><Hero /><Resort /><Stay /><Experiences /><Spa /><Dine /><Book /></main><Footer /><Motion /></>;
}
