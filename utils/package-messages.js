'use strict';

// Client-facing Slack messages for the monthly packages (Launch, Core, Growth),
// in English, Dutch and French. Edit the wording here. Placeholders:
//   {firstName}   the client's first name
//   {bookingUrl}  KICKOFF_BOOKING_URL (direct-purchase welcome only)
//   {cycleNumber} the new cycle's number (renewal only)
//
// UPGRADE_MESSAGES  existing client (usually a Paid Trial client) starts a package
// DIRECT_MESSAGES   new client buys a package directly, without a trial
// RENEWAL_MESSAGES  monthly renewal paid, a new cycle has started

// ─── Upgrade: welcome and congratulations ────────────────────────────────────
const UPGRADE_MESSAGES = {
  launch: {
    en: `Congratulations {firstName}, and welcome to Launch 🎉

Your Launch package is confirmed. Thank you for continuing with us.

Launch gives you a steady monthly flow of fresh creative to test. Each month we will produce:
• 2 concepts with 4 hooks each, 8 videos in total
• 3 static ads

Your first Launch cycle is set up and we are starting on it now. We will build on everything we have learned about your brand so far, so there is nothing new you need to send us.

As before, all updates, reviews and final files will be shared in this channel.`,

    nl: `Proficiat {firstName}, en welkom bij Launch 🎉

Je Launch-pakket is bevestigd. Bedankt dat je met ons verdergaat.

Met Launch krijg je elke maand een vaste stroom nieuwe creatives om te testen. Elke maand maken we:
• 2 concepten met elk 4 hooks, 8 video's in totaal
• 3 statische advertenties

Je eerste Launch-cyclus staat klaar en we gaan er nu mee aan de slag. We bouwen verder op alles wat we tot nu toe over je merk geleerd hebben, dus je hoeft ons niets nieuws te bezorgen.

Zoals voorheen delen we alle updates, reviews en eindbestanden in dit kanaal.`,

    fr: `Félicitations {firstName}, et bienvenue dans Launch 🎉

Votre forfait Launch est confirmé. Merci de poursuivre avec nous.

Launch vous apporte chaque mois un flux régulier de nouvelles créations à tester. Chaque mois, nous produirons :
• 2 concepts avec 4 accroches chacun, soit 8 vidéos au total
• 3 visuels statiques

Votre premier cycle Launch est prêt et nous commençons dès maintenant. Nous nous appuyons sur tout ce que nous avons appris sur votre marque jusqu'ici, vous n'avez donc rien de nouveau à nous envoyer.

Comme auparavant, toutes les mises à jour, révisions et fichiers finaux seront partagés dans ce canal.`,
  },

  core: {
    en: `Congratulations {firstName}, and welcome to Core 🎉

Your Core package is confirmed. Thank you for continuing with us.

Core is built for brands that want to test at pace and find their winners faster. Each month we will produce:
• 4 concepts with 4 hooks each, 16 videos in total
• 5 static ads with copy variants

That is twice the concepts of Launch, so we can test more angles side by side every month. Your first Core cycle is set up and we are starting on it now.

As before, all updates, reviews and final files will be shared in this channel.`,

    nl: `Proficiat {firstName}, en welkom bij Core 🎉

Je Core-pakket is bevestigd. Bedankt dat je met ons verdergaat.

Core is gemaakt voor merken die snel willen testen en sneller hun winnaars willen vinden. Elke maand maken we:
• 4 concepten met elk 4 hooks, 16 video's in totaal
• 5 statische advertenties met tekstvarianten

Dat zijn dubbel zoveel concepten als bij Launch, zodat we elke maand meer invalshoeken naast elkaar kunnen testen. Je eerste Core-cyclus staat klaar en we gaan er nu mee aan de slag.

Zoals voorheen delen we alle updates, reviews en eindbestanden in dit kanaal.`,

    fr: `Félicitations {firstName}, et bienvenue dans Core 🎉

Votre forfait Core est confirmé. Merci de poursuivre avec nous.

Core est conçu pour les marques qui veulent tester à un rythme soutenu et trouver plus vite leurs meilleures publicités. Chaque mois, nous produirons :
• 4 concepts avec 4 accroches chacun, soit 16 vidéos au total
• 5 visuels statiques avec variantes de texte

C'est deux fois plus de concepts qu'avec Launch, pour tester davantage d'angles en parallèle chaque mois. Votre premier cycle Core est prêt et nous commençons dès maintenant.

Comme auparavant, toutes les mises à jour, révisions et fichiers finaux seront partagés dans ce canal.`,
  },

  growth: {
    en: `Congratulations {firstName}, and welcome to Growth 🎉

Your Growth package is confirmed. Thank you for continuing with us, we are excited to scale with you.

Growth is our full creative engine, for brands ready to scale across placements. Each month we will produce:
• 6 concepts with 4 hooks each, 24 videos in total
• 10 static ads
• YouTube Shorts

Your first Growth cycle is set up and we are starting on it now. With this volume we can keep your ads fresh, beat creative fatigue and back your best performers every month.

As before, all updates, reviews and final files will be shared in this channel.`,

    nl: `Proficiat {firstName}, en welkom bij Growth 🎉

Je Growth-pakket is bevestigd. Bedankt dat je met ons verdergaat, we kijken ernaar uit om samen met je te groeien.

Growth is onze volledige creatieve motor, voor merken die klaar zijn om op te schalen over alle plaatsingen. Elke maand maken we:
• 6 concepten met elk 4 hooks, 24 video's in totaal
• 10 statische advertenties
• YouTube Shorts

Je eerste Growth-cyclus staat klaar en we gaan er nu mee aan de slag. Met dit volume houden we je advertenties fris, voorkomen we creatieve vermoeidheid en zetten we elke maand in op je best presterende advertenties.

Zoals voorheen delen we alle updates, reviews en eindbestanden in dit kanaal.`,

    fr: `Félicitations {firstName}, et bienvenue dans Growth 🎉

Votre forfait Growth est confirmé. Merci de poursuivre avec nous, nous sommes ravis de grandir à vos côtés.

Growth est notre moteur créatif complet, pour les marques prêtes à passer à l'échelle sur tous les emplacements. Chaque mois, nous produirons :
• 6 concepts avec 4 accroches chacun, soit 24 vidéos au total
• 10 visuels statiques
• Des YouTube Shorts

Votre premier cycle Growth est prêt et nous commençons dès maintenant. Avec ce volume, nous gardons vos publicités fraîches, évitons la lassitude créative et misons chaque mois sur vos meilleures performances.

Comme auparavant, toutes les mises à jour, révisions et fichiers finaux seront partagés dans ce canal.`,
  },
};

// ─── Direct purchase: welcome, then book the kickoff call ────────────────────
const DIRECT_MESSAGES = {
  launch: {
    en: `Welcome {firstName}, and congratulations on starting Launch 🎉

Your Launch package is confirmed. Thank you for choosing us.

This channel is your project workspace. Launch gives you a steady monthly flow of fresh creative to test. Each month we will produce:
• 2 concepts with 4 hooks each, 8 videos in total
• 3 static ads

All updates, reviews and final files will be shared here.

The next step is to book your kickoff call, so we can walk through your brief together and plan your first cycle.

{bookingUrl}

Any questions in the meantime, just message here. See you on the call.`,

    nl: `Welkom {firstName}, en proficiat met de start van Launch 🎉

Je Launch-pakket is bevestigd. Bedankt dat je voor ons kiest.

Dit kanaal is je projectwerkruimte. Met Launch krijg je elke maand een vaste stroom nieuwe creatives om te testen. Elke maand maken we:
• 2 concepten met elk 4 hooks, 8 video's in totaal
• 3 statische advertenties

Alle updates, reviews en eindbestanden delen we hier.

De volgende stap is het inplannen van je kickoffgesprek, zodat we samen je brief kunnen doornemen en je eerste cyclus kunnen plannen.

{bookingUrl}

Heb je ondertussen vragen, stuur ze gewoon hier. Tot op de call.`,

    fr: `Bienvenue {firstName}, et félicitations pour le lancement de Launch 🎉

Votre forfait Launch est confirmé. Merci de nous avoir choisis.

Ce canal est votre espace de projet. Launch vous apporte chaque mois un flux régulier de nouvelles créations à tester. Chaque mois, nous produirons :
• 2 concepts avec 4 accroches chacun, soit 8 vidéos au total
• 3 visuels statiques

Toutes les mises à jour, révisions et fichiers finaux seront partagés ici.

La prochaine étape consiste à réserver votre appel de lancement, afin de parcourir votre brief ensemble et de planifier votre premier cycle.

{bookingUrl}

Pour toute question d'ici là, écrivez-nous simplement ici. À bientôt lors de l'appel.`,
  },

  core: {
    en: `Welcome {firstName}, and congratulations on starting Core 🎉

Your Core package is confirmed. Thank you for choosing us.

This channel is your project workspace. Core is built for brands that want to test at pace and find their winners faster. Each month we will produce:
• 4 concepts with 4 hooks each, 16 videos in total
• 5 static ads with copy variants

All updates, reviews and final files will be shared here.

The next step is to book your kickoff call, so we can walk through your brief together and plan your first cycle.

{bookingUrl}

Any questions in the meantime, just message here. See you on the call.`,

    nl: `Welkom {firstName}, en proficiat met de start van Core 🎉

Je Core-pakket is bevestigd. Bedankt dat je voor ons kiest.

Dit kanaal is je projectwerkruimte. Core is gemaakt voor merken die snel willen testen en sneller hun winnaars willen vinden. Elke maand maken we:
• 4 concepten met elk 4 hooks, 16 video's in totaal
• 5 statische advertenties met tekstvarianten

Alle updates, reviews en eindbestanden delen we hier.

De volgende stap is het inplannen van je kickoffgesprek, zodat we samen je brief kunnen doornemen en je eerste cyclus kunnen plannen.

{bookingUrl}

Heb je ondertussen vragen, stuur ze gewoon hier. Tot op de call.`,

    fr: `Bienvenue {firstName}, et félicitations pour le lancement de Core 🎉

Votre forfait Core est confirmé. Merci de nous avoir choisis.

Ce canal est votre espace de projet. Core est conçu pour les marques qui veulent tester à un rythme soutenu et trouver plus vite leurs meilleures publicités. Chaque mois, nous produirons :
• 4 concepts avec 4 accroches chacun, soit 16 vidéos au total
• 5 visuels statiques avec variantes de texte

Toutes les mises à jour, révisions et fichiers finaux seront partagés ici.

La prochaine étape consiste à réserver votre appel de lancement, afin de parcourir votre brief ensemble et de planifier votre premier cycle.

{bookingUrl}

Pour toute question d'ici là, écrivez-nous simplement ici. À bientôt lors de l'appel.`,
  },

  growth: {
    en: `Welcome {firstName}, and congratulations on starting Growth 🎉

Your Growth package is confirmed. Thank you for choosing us, we are excited to scale with you.

This channel is your project workspace. Growth is our full creative engine, for brands ready to scale across placements. Each month we will produce:
• 6 concepts with 4 hooks each, 24 videos in total
• 10 static ads
• YouTube Shorts

All updates, reviews and final files will be shared here.

The next step is to book your kickoff call, so we can walk through your brief together and plan your first cycle.

{bookingUrl}

Any questions in the meantime, just message here. See you on the call.`,

    nl: `Welkom {firstName}, en proficiat met de start van Growth 🎉

Je Growth-pakket is bevestigd. Bedankt dat je voor ons kiest, we kijken ernaar uit om samen met je te groeien.

Dit kanaal is je projectwerkruimte. Growth is onze volledige creatieve motor, voor merken die klaar zijn om op te schalen over alle plaatsingen. Elke maand maken we:
• 6 concepten met elk 4 hooks, 24 video's in totaal
• 10 statische advertenties
• YouTube Shorts

Alle updates, reviews en eindbestanden delen we hier.

De volgende stap is het inplannen van je kickoffgesprek, zodat we samen je brief kunnen doornemen en je eerste cyclus kunnen plannen.

{bookingUrl}

Heb je ondertussen vragen, stuur ze gewoon hier. Tot op de call.`,

    fr: `Bienvenue {firstName}, et félicitations pour le lancement de Growth 🎉

Votre forfait Growth est confirmé. Merci de nous avoir choisis, nous sommes ravis de grandir à vos côtés.

Ce canal est votre espace de projet. Growth est notre moteur créatif complet, pour les marques prêtes à passer à l'échelle sur tous les emplacements. Chaque mois, nous produirons :
• 6 concepts avec 4 accroches chacun, soit 24 vidéos au total
• 10 visuels statiques
• Des YouTube Shorts

Toutes les mises à jour, révisions et fichiers finaux seront partagés ici.

La prochaine étape consiste à réserver votre appel de lancement, afin de parcourir votre brief ensemble et de planifier votre premier cycle.

{bookingUrl}

Pour toute question d'ici là, écrivez-nous simplement ici. À bientôt lors de l'appel.`,
  },
};

// ─── Renewal: a new monthly cycle has started ────────────────────────────────
// One per language; the package name and monthly scope are filled in from
// utils/plans.js.
const RENEWAL_MESSAGES = {
  en: `Hi {firstName},

Your {plan} renewal has come through, thank you. Cycle {cycleNumber} has started.

This month we will produce {scope}. We will share updates, reviews and final files here as usual.`,

  nl: `Hoi {firstName},

Je {plan}-verlenging is goed ontvangen, bedankt. Cyclus {cycleNumber} is gestart.

Deze maand maken we {scope}. Zoals gewoonlijk delen we updates, reviews en eindbestanden hier.`,

  fr: `Bonjour {firstName},

Le renouvellement de votre forfait {plan} a bien été reçu, merci. Le cycle {cycleNumber} a commencé.

Ce mois-ci, nous produirons {scope}. Comme d'habitude, nous partagerons ici les mises à jour, révisions et fichiers finaux.`,
};

function fill(text, values) {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key] ?? '') : match));
}

function pick(set, packageKey, language) {
  const byLanguage = set[packageKey];
  if (!byLanguage) throw new Error(`No message for package "${packageKey}"`);
  return byLanguage[language] || byLanguage.en;
}

// packageKey: launch | core | growth. language: en | nl | fr (falls back to en).
function upgradeMessage(packageKey, language, firstName) {
  return fill(pick(UPGRADE_MESSAGES, packageKey, language), { firstName });
}

function directWelcomeMessage(packageKey, language, firstName, bookingUrl) {
  return fill(pick(DIRECT_MESSAGES, packageKey, language), { firstName, bookingUrl });
}

// pkg: an entry from utils/plans.js PACKAGES
function renewalMessage(pkg, language, firstName, cycleNumber) {
  const text = RENEWAL_MESSAGES[language] || RENEWAL_MESSAGES.en;
  const scope = pkg.deliverables[language] || pkg.deliverables.en;
  return fill(text, { firstName, plan: pkg.label, cycleNumber, scope });
}

module.exports = {
  UPGRADE_MESSAGES,
  DIRECT_MESSAGES,
  RENEWAL_MESSAGES,
  upgradeMessage,
  directWelcomeMessage,
  renewalMessage,
};
