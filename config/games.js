// Game catalogue used by the casino game specs.
//
// `markets` reflects where the game is currently listed. Specs skip
// automatically when the active market does not offer the game, so the
// suite stays green across Gambia, Uganda and Sierra Leone.
export const games = {
  aviator: {
    name: 'Aviator',
    slug: 'aviator',
    markets: ['gambia', 'uganda', 'sierraLeone'],
  },

  swiminator: {
    name: 'Swiminator',
    slug: 'swiminator',
    markets: ['gambia', 'uganda', 'sierraLeone'],
  },

  buffaloSevenJackpot: {
    name: 'Buffalo Seven Jackpot',
    slug: 'buffalo-seven-jackpot',
    markets: ['gambia', 'uganda'],
  },

  flamingChillies: {
    name: 'Flaming Chillies',
    slug: 'flaming-chillies',
    markets: ['gambia', 'uganda', 'sierraLeone'],
  },

  navigator: {
    name: 'Navigator',
    slug: 'navigator',
    markets: ['gambia', 'sierraLeone'],
  },

  jetX: {
    name: 'Jet X',
    cardName: 'JetX',
    slug: 'jet-x',
    markets: ['gambia', 'uganda', 'sierraLeone'],
  },

  epic666: {
    name: 'Epic 666',
    slug: 'epic-sixsixsix',
    markets: ['gambia', 'uganda', 'sierraLeone'],
  },
};
