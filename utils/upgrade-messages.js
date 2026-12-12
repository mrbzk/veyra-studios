'use strict';

// Welcome and congratulations message posted in the client's own Slack channel
// when an existing client (usually a Paid Trial client) starts a Launch, Core
// or Growth package. One message per package per language, so each package
// gets its own wording. Edit the text here; keep {firstName} as the
// placeholder for the client's first name.

const MESSAGES = {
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

// packageKey: launch | core | growth. language: en | nl | fr (falls back to en).
function upgradeMessage(packageKey, language, firstName) {
  const byLanguage = MESSAGES[packageKey];
  if (!byLanguage) throw new Error(`No upgrade message for package "${packageKey}"`);
  const text = byLanguage[language] || byLanguage.en;
  return text.replace(/\{firstName\}/g, firstName || '');
}

module.exports = { MESSAGES, upgradeMessage };
