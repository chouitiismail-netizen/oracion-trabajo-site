import HomeClient from '../components/HomeClient';
import JsonLd from '../components/JsonLd';
import { getSpiritualPages } from '../lib/content';
import { generateHomePageSchemas } from '../lib/seo';

export default function HomePage() {
  const allPages = getSpiritualPages();
  const schemas = generateHomePageSchemas();

  return (
    <>
      <JsonLd data={schemas} />
      <HomeClient allPages={allPages} />
    </>
  );
}
