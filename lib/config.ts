// Curated content configuration for homepage sections

export const START_HERE_SLUGS = [
  'oraciones-por-el-trabajo',
  'oracion-por-el-trabajo',
  'oracion-antes-de-ir-al-trabajo',
  'oracion-por-el-trabajo-diario',
  'oracion-para-encontrar-trabajo',
  'oracion-por-un-nuevo-empleo',
];

export const FEATURED_SLUGS = [
  'oracion-para-abrir-puertas-laborales',
  'oracion-para-prosperar-en-el-trabajo',
  'oracion-por-estabilidad-laboral',
  'oracion-para-trabajar-con-paz',
  'oracion-por-bendicion-en-el-trabajo',
  'oracion-por-sabiduria-en-el-trabajo',
];

// Primary prayer for main CTA
export const PRIMARY_PRAYER_SLUG = 'oraciones-por-el-trabajo';

// Quick action categories with icons and slugs
export interface QuickAction {
  id: string;
  label: string;
  icon: 'anxiety' | 'gratitude' | 'protection' | 'family' | 'trust';
  slug: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'nuevo-empleo', label: 'Nuevo empleo', icon: 'protection', slug: 'oracion-por-un-nuevo-empleo' },
  { id: 'paz', label: 'Paz laboral', icon: 'trust', slug: 'oracion-para-trabajar-con-paz' },
  { id: 'provision', label: 'Provisión', icon: 'gratitude', slug: 'oracion-por-ingresos-y-provision' },
  { id: 'sabiduria', label: 'Sabiduría', icon: 'family', slug: 'oracion-por-sabiduria-en-el-trabajo' },
  { id: 'desempleo', label: 'Desempleo', icon: 'anxiety', slug: 'oracion-por-el-desempleo' },
];

// Daily verse for "Santo del día" equivalent
export const DAILY_VERSES = [
  { text: 'Todo lo que hagan, háganlo de corazón, como para el Señor y no para los hombres.', reference: 'Colosenses 3:23' },
  { text: 'Encomienda al Señor tus obras, y tus proyectos se cumplirán.', reference: 'Proverbios 16:3' },
  { text: 'El Señor bendice el trabajo honesto y prospera la obra de tus manos.', reference: 'Proverbios 10:4' },
  { text: 'Confía en el Señor con todo tu corazón y no te apoyes en tu propia prudencia.', reference: 'Proverbios 3:5' },
  { text: 'Sean fuertes y valientes. No tengan miedo ni se amedrenten, porque el Señor su Dios irá con ustedes.', reference: 'Deuteronomio 31:6' },
];

export function getDailyVerse() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}
