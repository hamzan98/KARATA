import { useSettings, type Language } from './settings';

const en = {
  'settings.title': 'Settings',
  'settings.sound': 'Sound effects',
  'settings.soundDesc': 'Card sounds and win jingles',
  'settings.music': 'Music',
  'settings.musicDesc': 'Calm background music',
  'settings.language': 'Language',
  'settings.languageDesc': 'Menus and game buttons',
  'settings.terms': 'Terms of Use',
  'settings.support': 'Support',
  'settings.close': 'Close',
  'settings.back': 'Back',

  'terms.title': 'Terms of Use',

  'support.title': 'Contact Support',
  'support.intro': 'Tell us about a problem or an idea. Your email app will open with your message ready to send.',
  'support.name': 'Your name (optional)',
  'support.email': 'Your email (optional)',
  'support.topic': 'Topic',
  'support.topicBug': 'Problem with the game',
  'support.topicIdea': 'Suggestion',
  'support.topicQuestion': 'Question',
  'support.topicOther': 'Other',
  'support.message': 'Message',
  'support.messagePlaceholder': 'Write your message here',
  'support.send': 'Send message',
  'support.sent': 'Your email app should have opened. Send the email to finish.',

  'app.restart': 'Restart',
  'app.menu': 'Menu',

  'game.drawCard': 'Draw Card',
  'game.drawN': 'Draw {n} Cards',
  'game.acceptSkip': 'Accept Skip',
  'game.endGame': 'End Game',
  'game.playCard': 'Play Card',
  'game.playN': 'Play {n} Cards',
  'game.finishPair': 'Finish with Pair',
  'game.finishN': 'Finish with {n} Cards',
  'game.thinking': 'Computer is thinking...',
  'game.empty': 'Empty',
  'game.play': 'Play',
  'game.deck': 'DECK',
  'game.discard': 'DISCARD',
  'game.titleSkip': 'Accept the skip',
  'game.titleEnd': 'End the game',
  'game.titleDraw': 'Draw a card',

  'hand.turn': 'Turn',
  'hand.winner': 'Winner',
  'hand.oneCard': 'One card!',
  'hand.hidden': 'hidden',
  'hand.noCards': 'No cards left',
  'hand.pair': 'Pair finish!',
  'hand.triple': 'Triple finish!',
  'hand.four': 'Four finish!',

  'win.you': 'You Win!',
  'win.computer': 'Computer Wins!',
  'win.player': '{name} Wins!',
  'win.better': 'Better luck next time — try again!',
  'win.victory': 'All cards played. Victory!',
  'win.again': 'Play Again',
  'win.menu': 'Main Menu',
  'win.yourCard': 'Your last card',
  'win.yourCards': 'Your last cards',
  'win.ownerCard': "{name}'s last card",
  'win.ownerCards': "{name}'s last cards",
} as const;

export type TKey = keyof typeof en;

const sw: Record<TKey, string> = {
  'settings.title': 'Mipangilio',
  'settings.sound': 'Sauti za mchezo',
  'settings.soundDesc': 'Sauti za karata na ushindi',
  'settings.music': 'Muziki',
  'settings.musicDesc': 'Muziki mwanana wa nyuma',
  'settings.language': 'Lugha',
  'settings.languageDesc': 'Menyu na vitufe vya mchezo',
  'settings.terms': 'Masharti ya Matumizi',
  'settings.support': 'Msaada',
  'settings.close': 'Funga',
  'settings.back': 'Rudi',

  'terms.title': 'Masharti ya Matumizi',

  'support.title': 'Wasiliana na Msaada',
  'support.intro': 'Tuambie kuhusu tatizo au wazo lako. Programu yako ya barua pepe itafunguka na ujumbe wako ukiwa tayari kutumwa.',
  'support.name': 'Jina lako (si lazima)',
  'support.email': 'Barua pepe yako (si lazima)',
  'support.topic': 'Mada',
  'support.topicBug': 'Tatizo kwenye mchezo',
  'support.topicIdea': 'Pendekezo',
  'support.topicQuestion': 'Swali',
  'support.topicOther': 'Nyingine',
  'support.message': 'Ujumbe',
  'support.messagePlaceholder': 'Andika ujumbe wako hapa',
  'support.send': 'Tuma ujumbe',
  'support.sent': 'Programu yako ya barua pepe inapaswa kuwa imefunguka. Tuma barua pepe ili kukamilisha.',

  'app.restart': 'Anza Upya',
  'app.menu': 'Menyu',

  'game.drawCard': 'Chukua Karata',
  'game.drawN': 'Chukua Karata {n}',
  'game.acceptSkip': 'Kubali Kuruka',
  'game.endGame': 'Maliza Mchezo',
  'game.playCard': 'Cheza Karata',
  'game.playN': 'Cheza Karata {n}',
  'game.finishPair': 'Maliza kwa Jozi',
  'game.finishN': 'Maliza kwa Karata {n}',
  'game.thinking': 'Kompyuta inafikiria...',
  'game.empty': 'Tupu',
  'game.play': 'Cheza',
  'game.deck': 'ZILIZOBAKI',
  'game.discard': 'ZILIZOCHEZWA',
  'game.titleSkip': 'Kubali kuruka',
  'game.titleEnd': 'Maliza mchezo',
  'game.titleDraw': 'Chukua karata',

  'hand.turn': 'Zamu',
  'hand.winner': 'Mshindi',
  'hand.oneCard': 'Karata moja!',
  'hand.hidden': 'zimefichwa',
  'hand.noCards': 'Hakuna karata',
  'hand.pair': 'Jozi ya mwisho!',
  'hand.triple': 'Tatu za mwisho!',
  'hand.four': 'Nne za mwisho!',

  'win.you': 'Umeshinda!',
  'win.computer': 'Kompyuta Imeshinda!',
  'win.player': '{name} Ameshinda!',
  'win.better': 'Bahati nzuri wakati ujao — jaribu tena!',
  'win.victory': 'Karata zote zimechezwa. Ushindi!',
  'win.again': 'Cheza Tena',
  'win.menu': 'Menyu Kuu',
  'win.yourCard': 'Karata yako ya mwisho',
  'win.yourCards': 'Karata zako za mwisho',
  'win.ownerCard': 'Karata ya mwisho ya {name}',
  'win.ownerCards': 'Karata za mwisho za {name}',
};

const dictionaries: Record<Language, Record<TKey, string>> = { en, sw };

export type TFunction = (key: TKey, vars?: Record<string, string | number>) => string;

export function translate(language: Language, key: TKey, vars?: Record<string, string | number>): string {
  let text = dictionaries[language][key] ?? en[key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

export function useT(): TFunction {
  const { language } = useSettings();
  return (key, vars) => translate(language, key, vars);
}

export const TERMS: Record<Language, { title: string; body: string }[]> = {
  en: [
    {
      title: '1. Using the game',
      body: 'Last Card is a free card game made for fun. Please use it for personal, non-commercial purposes.',
    },
    {
      title: '2. No real money',
      body: 'The game is for entertainment only. There is no gambling, no real-money play and no in-game purchases.',
    },
    {
      title: '3. Privacy',
      body: 'Your settings (sound, music and language) are saved on your own device. Online and same-WiFi matches connect your device directly to your friend’s device. If you contact support, we only use the details you send to reply to you.',
    },
    {
      title: '4. Fair play',
      body: 'Please play fairly and respect other players.',
    },
    {
      title: '5. Artwork and photos',
      body: 'Card artwork and photos belong to their respective owners.',
    },
    {
      title: '6. Changes and responsibility',
      body: 'The game is provided “as is”, without any warranty. These terms may change from time to time. Continuing to use the game means you accept the latest version.',
    },
  ],
  sw: [
    {
      title: '1. Kutumia mchezo',
      body: 'Last Card ni mchezo wa karata wa bure kwa burudani. Tafadhali utumie kwa matumizi binafsi yasiyo ya kibiashara.',
    },
    {
      title: '2. Hakuna pesa halisi',
      body: 'Mchezo huu ni kwa burudani tu. Hakuna kamari, hakuna kucheza kwa pesa halisi wala manunuzi ndani ya mchezo.',
    },
    {
      title: '3. Faragha',
      body: 'Mipangilio yako (sauti, muziki na lugha) huhifadhiwa kwenye kifaa chako pekee. Michezo ya mtandaoni au WiFi moja huunganisha kifaa chako moja kwa moja na kifaa cha rafiki yako. Ukiwasiliana na msaada, tunatumia taarifa unazotuma kwa ajili ya kukujibu tu.',
    },
    {
      title: '4. Cheza kwa haki',
      body: 'Tafadhali cheza kwa haki na uwaheshimu wachezaji wengine.',
    },
    {
      title: '5. Michoro na picha',
      body: 'Michoro ya karata na picha ni mali ya wamiliki wake husika.',
    },
    {
      title: '6. Mabadiliko na dhima',
      body: 'Mchezo hutolewa “kama ulivyo”, bila dhamana yoyote. Masharti haya yanaweza kubadilika. Kuendelea kutumia mchezo kunamaanisha unakubali toleo la hivi karibuni.',
    },
  ],
};
