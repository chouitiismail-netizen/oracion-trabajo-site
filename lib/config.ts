// Curated content configuration for homepage sections

export const START_HERE_SLUGS = [
  'oraciones-para-momentos-dificiles',
  'oracion-para-momentos-dificiles',
  'oracion-en-medio-de-la-prueba',
  'oracion-para-no-rendirse',
  'oracion-para-tener-fuerzas',
  'oracion-para-seguir-adelante',
];

export const FEATURED_SLUGS = [
  'oracion-para-tiempos-dificiles',
  'oracion-cuando-todo-sale-mal',
  'oracion-por-fortaleza-y-animo',
  'oracion-para-confiar-en-dios-en-crisis',
  'oracion-para-encontrar-esperanza',
  'oracion-para-paz-en-la-tormenta',
];

// Primary prayer for main CTA
export const PRIMARY_PRAYER_SLUG = 'oraciones-para-momentos-dificiles';

// Quick action categories with icons and slugs
export interface QuickAction {
  id: string;
  label: string;
  icon: 'anxiety' | 'gratitude' | 'protection' | 'family' | 'trust';
  slug: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'fuerzas', label: 'Tener fuerzas', icon: 'protection', slug: 'oracion-para-tener-fuerzas' },
  { id: 'esperanza', label: 'Esperanza', icon: 'trust', slug: 'oracion-para-encontrar-esperanza' },
  { id: 'paz', label: 'Paz en crisis', icon: 'gratitude', slug: 'oracion-para-paz-en-la-tormenta' },
  { id: 'consuelo', label: 'Consuelo', icon: 'family', slug: 'oracion-por-consuelo-y-fe' },
  { id: 'perseverar', label: 'Perseverar', icon: 'anxiety', slug: 'oracion-para-perseverar' },
];

// Daily verse for "Santo del día" equivalent
export const DAILY_VERSES = [
  { text: 'Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo.', reference: 'Salmos 23:4' },
  { text: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo.', reference: 'Isaías 41:10' },
  { text: 'Jehová está cerca de los quebrantados de corazón, y salva a los contritos de espíritu.', reference: 'Salmos 34:18' },
  { text: 'Vengan a mí todos los que están cansados y agobiados, y yo les daré descanso.', reference: 'Mateo 11:28' },
  { text: 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración.', reference: 'Filipenses 4:6' },
];

export function getDailyVerse() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}
