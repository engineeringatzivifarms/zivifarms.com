/**
 * Every outlet that has covered Zivi Farms / MushVision.
 *
 * Single source of truth: the homepage logo wall and the /press page both read
 * from here, so adding coverage means adding one entry and nothing else.
 *
 * One entry per OUTLET, not per URL. When the same outlet runs the piece in
 * more than one language edition, list the extra editions under `alsoIn` so the
 * publisher's logo appears once rather than repeating down the page.
 *
 * Keep newest first — both views rely on that order.
 */
export const PRESS = [
  {
    id: 'nieuwe-oogst',
    outlet: 'Nieuwe Oogst',
    logo: '/assets/press/nieuweoogst.svg',
    // Very wide wordmark (5.6:1). At a shared height it out-weighs the rest,
    // so it is nudged down; compact marks like SBGU are nudged up.
    logoScale: 0.9,
    edition: 'Netherlands',
    language: 'Dutch',
    date: '2026-10-13',
    type: 'Interview',
    title: '‘MushVision brengt champignonteelt stap verder met AI’',
    url: 'https://www.nieuweoogst.nl/nieuws/2026/10/13/mushvision-brengt-champignonteelt-stap-verder-met-ai',
    excerpt:
      'MushVision ontwikkelt AI om champignons te tellen, de grootte te bepalen en opbrengsten te voorspellen.',
  },
  {
    id: 'verticalfarmdaily',
    outlet: 'VerticalFarmDaily',
    logo: '/assets/press/verticalfarmdaily.svg',
    logoScale: 1.05,
    edition: 'International',
    language: 'English',
    date: '2026-10-12',
    title: 'MushVision aims to improve mushroom monitoring with AI',
    url: 'https://www.verticalfarmdaily.com/article/9882069/mushvision-aims-to-improve-mushroom-monitoring-with-ai/',
    excerpt:
      'The system counts the mushrooms, measures their size, estimates their weight, forecasts development over the coming days, and flags those that require closer inspection.',
  },
  {
    id: 'freshplaza',
    outlet: 'FreshPlaza',
    logo: '/assets/press/freshplaza.svg',
    edition: 'International',
    language: 'English',
    date: '2026-10-09',
    kicker: 'From growing room to data',
    title: 'MushVision aims to improve mushroom monitoring with AI',
    url: 'https://www.freshplaza.com/article/9881169/mushvision-aims-to-improve-mushroom-monitoring-with-ai/',
    excerpt:
      'MushVision is looking for Dutch mushroom growers willing to test its AI system on an actual growing bed.',
    alsoIn: [
      {
        language: 'German',
        url: 'https://www.freshplaza.de/article/9881171/neues-system-analysiert-champignonbetten-in-echtzeit/',
      },
    ],
  },
  {
    id: 'sbgu',
    outlet: 'SBGU',
    logo: '/assets/press/sbgu.jpg',
    logoScale: 1.2,
    edition: 'Poland',
    language: 'Polish',
    date: '2026-10-01',
    kicker: 'Od komory uprawowej do liczb',
    title: 'MushVision dąży do inteligentniejszego monitorowania pieczarek',
    url: 'https://www.sbgu.com.pl/p/6763/a-moze-na-podlasiu',
    excerpt:
      'MushVision poszukuje holenderskich hodowców pieczarek, którzy chcieliby przetestować system sztucznej inteligencji (AI) na prawdziwym podłożu uprawowym.',
  },
  {
    id: 'agf',
    outlet: 'AGF.nl',
    logo: '/assets/press/agf.svg',
    edition: 'Netherlands',
    language: 'Dutch',
    date: '2026-09-29',
    kicker: 'Van teeltcel naar cijfers',
    title: 'MushVision wil champignonmonitoring slimmer maken',
    url: 'https://www.agf.nl/article/9876872/van-teeltcel-naar-cijfers-mushvision-wil-champignonmonitoring-slimmer-maken/',
    excerpt:
      'MushVision zoekt Nederlandse champignontelers die het AI-systeem op een echt bed willen testen.',
  },
];

/** "13 October 2026" from an ISO date, without pulling in a date library. */
export function formatPressDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
