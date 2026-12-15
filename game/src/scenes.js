(function() {
  const CANVAS_W = 580;
  const CANVAS_H = 508;

  const SCENES = [
    {
      id: 'attic',
      index: 0,
      name: 'Sunlit Attic Atelier',
      subtitle: 'Cozy artist studio under timber rafters with sunbeams and warmth',
      difficulty: 'EASY',
      timeLimit: 120,
      palette: { bg: '#2b2118', accent: '#e4b85b' },
      diffs: [
        { id: 'att_1', x: 115, y: 108, r: 30, label: 'Arched window sky/cloud', clue: 'Look closely at the cloud formation in the sky window.', kind: 'detail' },
        { id: 'att_2', x: 275, y: 178, r: 30, label: 'Bookshelf owl figurine', clue: 'Inspect the little owl ornament on the wooden bookshelf.', kind: 'color' },
        { id: 'att_3', x: 455, y: 128, r: 30, label: 'Analog wall clock hands', clue: 'Check the round analog wall clock time.', kind: 'detail' },
        { id: 'att_4', x: 165, y: 315, r: 30, label: 'Easel sunset canvas motif', clue: 'Examine the painting on the artist wooden easel.', kind: 'color' },
        { id: 'att_5', x: 335, y: 398, r: 30, label: 'Sleeping calico cat tail & collar', clue: 'Look at the sleeping cat resting on the patterned rug.', kind: 'pose' },
        { id: 'att_6', x: 478, y: 340, r: 30, label: 'Porcelain teacup color & position', clue: 'Check the tea table kettle and cup set.', kind: 'move' }
      ]
    },
    {
      id: 'glasshouse',
      index: 1,
      name: 'Botanical Glasshouse',
      subtitle: 'Victorian conservatory with blooming flora and trickling stone fountain',
      difficulty: 'MEDIUM',
      timeLimit: 125,
      palette: { bg: '#1c2822', accent: '#2ecc71' },
      diffs: [
        { id: 'gls_1', x: 118, y: 92, r: 30, label: 'Hanging brass lantern', clue: 'Examine the ornate iron lantern hanging from the glass roof.', kind: 'add' },
        { id: 'gls_2', x: 248, y: 152, r: 30, label: 'Terracotta shelf cactus pot', clue: 'Check the plants on the upper tiered plant shelf.', kind: 'remove' },
        { id: 'gls_3', x: 438, y: 106, r: 30, label: 'Misty hillside cypress tree', clue: 'Look through the conservatory glass at the hills outside.', kind: 'detail' },
        { id: 'gls_4', x: 308, y: 286, r: 30, label: 'Fountain koi fish color', clue: 'Check the swimming koi fish in the carved stone fountain.', kind: 'color' },
        { id: 'gls_5', x: 128, y: 386, r: 30, label: 'Copper watering can beside bench', clue: 'Inspect the floor beside the wooden bench.', kind: 'move' },
        { id: 'gls_6', x: 468, y: 342, r: 30, label: 'Blooming hibiscus petals', clue: 'Count and inspect the blossoms on the large flowerpot.', kind: 'detail' },
        { id: 'gls_7', x: 235, y: 412, r: 30, label: 'Extra lily pad & lotus / potted fern', clue: 'Look closely at the water surface inside the fountain basin.', kind: 'count' }
      ]
    },
    {
      id: 'harbor',
      index: 2,
      name: 'Harbor Boardwalk',
      subtitle: 'Golden-hour coastal pier with striped lighthouse and gentle waves',
      difficulty: 'MEDIUM+',
      timeLimit: 125,
      palette: { bg: '#21262d', accent: '#f39c12' },
      diffs: [
        { id: 'hrb_1', x: 95, y: 126, r: 30, label: 'Lighthouse red/white stripe & beacon', clue: 'Inspect the coastal lighthouse tower and lantern.', kind: 'detail' },
        { id: 'hrb_2', x: 245, y: 76, r: 30, label: 'Extra soaring seagull', clue: 'Look up at the evening sky above the harbor.', kind: 'count' },
        { id: 'hrb_3', x: 408, y: 178, r: 30, label: 'Distant sailboat sail color', clue: 'Check the small sailboats out on the horizon bay.', kind: 'color' },
        { id: 'hrb_4', x: 168, y: 392, r: 30, label: 'Coiled harbor rope / pier lantern', clue: 'Examine the wooden pier decking and mooring gear.', kind: 'move' },
        { id: 'hrb_5', x: 315, y: 272, r: 30, label: 'Seaside cafe striped awning colors', clue: 'Look at the storefront awning of the boardwalk cafe.', kind: 'color' },
        { id: 'hrb_6', x: 468, y: 342, r: 30, label: 'Red-white life preserver ring position', clue: 'Check the safety buoy mounted on the pier railing.', kind: 'move' },
        { id: 'hrb_7', x: 88, y: 418, r: 30, label: 'Stacked wooden cargo crate mark', clue: 'Inspect the cargo crates piled near the dock edge.', kind: 'detail' }
      ]
    },
    {
      id: 'market',
      index: 3,
      name: 'Lantern Night Market',
      subtitle: 'Vibrant evening alley filled with glowing festival lanterns and food stalls',
      difficulty: 'HARD',
      timeLimit: 130,
      palette: { bg: '#2b161e', accent: '#e74c3c' },
      diffs: [
        { id: 'mkt_1', x: 182, y: 148, r: 30, label: 'Glowing paper lantern crimson vs jade', clue: 'Compare the glowing overhead festival lanterns.', kind: 'color' },
        { id: 'mkt_2', x: 286, y: 232, r: 30, label: 'Ramen stall noren curtain crest / steam', clue: 'Examine the fabric noren curtains of the noodle stall.', kind: 'detail' },
        { id: 'mkt_3', x: 355, y: 312, r: 30, label: 'Lucky cat waving paw & red bib', clue: 'Look at the beckoning maneki-neko figurine on the counter.', kind: 'pose' },
        { id: 'mkt_4', x: 88, y: 224, r: 30, label: 'Hanging calligraphy signboard color', clue: 'Check the wooden shop signboards along the alley wall.', kind: 'color' },
        { id: 'mkt_5', x: 458, y: 354, r: 30, label: 'Potted bamboo extra stalk', clue: 'Count the bamboo stems in the corner courtyard planter.', kind: 'count' },
        { id: 'mkt_6', x: 472, y: 168, r: 30, label: 'Backlit window shutter color', clue: 'Inspect the second-story lattice window shutters.', kind: 'color' },
        { id: 'mkt_7', x: 318, y: 128, r: 30, label: 'Extra amber festival lantern overhead', clue: 'Look closely at the string of lanterns overhead.', kind: 'count' },
        { id: 'mkt_8', x: 212, y: 434, r: 30, label: 'Wooden street stool / cobblestone reflection', clue: 'Check the cobblestone pavement and street furniture.', kind: 'move' }
      ]
    },
    {
      id: 'clockmaker',
      index: 4,
      name: 'Clockmaker’s Workshop',
      subtitle: 'Intricate mechanical sanctuary filled with ticking clocks, gears, and brass',
      difficulty: 'MASTER',
      timeLimit: 140,
      palette: { bg: '#1d1916', accent: '#d4af37' },
      diffs: [
        { id: 'clk_1', x: 290, y: 84, r: 30, label: 'Stained-glass transom center jewel', clue: 'Examine the decorative stained glass arched window.', kind: 'color' },
        { id: 'clk_2', x: 104, y: 212, r: 30, label: 'Grandfather clock Roman dial & pendulum', clue: 'Check the face and swinging pendulum of the tall clock.', kind: 'detail' },
        { id: 'clk_3', x: 446, y: 142, r: 30, label: 'Interlocking wall brass gear spokes', clue: 'Inspect the large wall-mounted brass clockwork gears.', kind: 'count' },
        { id: 'clk_4', x: 248, y: 308, r: 30, label: 'Articulated brass workbench lamp shade', clue: 'Look at the adjustable magnifying desk lamp on the bench.', kind: 'move' },
        { id: 'clk_5', x: 368, y: 336, r: 30, label: 'Vintage brass globe ocean color', clue: 'Examine the desktop brass globe and map details.', kind: 'color' },
        { id: 'clk_6', x: 486, y: 368, r: 30, label: 'Velvet armchair gold tassel cushion', clue: 'Check the reading armchair and decorative cushion.', kind: 'detail' },
        { id: 'clk_7', x: 192, y: 158, r: 30, label: 'Framed mechanical blueprint diagram', clue: 'Inspect the technical drawing hanging on the wood-paneled wall.', kind: 'detail' },
        { id: 'clk_8', x: 182, y: 432, r: 30, label: 'Stacked gilt leather ledgers ribbon', clue: 'Check the pile of leather-bound record books on the floor.', kind: 'color' },
        { id: 'clk_9', x: 312, y: 424, r: 30, label: 'Brass candlestick flame & holder', clue: 'Look closely at the lit candlestick on the work desk.', kind: 'add' }
      ]
    }
  ];

  window.SpotScenes = {
    CANVAS_W,
    CANVAS_H,
    SCENES,
    getScene(index) {
      return SCENES[index] || SCENES[0];
    },
    getSceneById(id) {
      return SCENES.find(s => s.id === id) || SCENES[0];
    }
  };
})();
