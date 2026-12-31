{
  const $ = id => document.getElementById(id);

  // Heroes: words and level 1 numbers from the game's data/characters.json. Fighters guard, shooters reach (in map tiles)
  const heroes = [
    ['kessa', 'Kessa Ironreed', 'Warrior, high attack', 'Captain of the marsh clans, with a sword as long as Kessa is tall. Warriors nearby take less damage.', [800, 28, 2, 'Guards', 4.5], [['fury', 'Fury', 'Strikes twice as fast and much harder.'], ['lifesteal', 'Lifesteal', 'Damage dealt comes back as health.']]],
    ['tovin', 'Tovin Farsight', 'Archer, high range', 'Half hawk, half human, from the high steppe. Archer towers nearby reach further.', [400, 32, 0, 'Reach', 5.5], [['mark', 'Long Shot', 'You aim. One heavy arrow goes through everyone in its way.'], ['arrowrain', 'Arrow Rain', 'You aim. Showers of arrows come down on one place.']]],
    ['bruma', 'Bruma Oakhaul', 'Tank, high health and armor', 'A mountain dwarf with a cauldron for a helmet and a wok for a shield. Tanks nearby gain armor.', [1100, 15, 7, 'Guards', 7], [['castiron', 'Cast Iron', 'Double health and heavy armor.'], ['earthring', 'Earthen Ring', 'Walls of earth. Nobody gets out.']]],
    ['ilyr', 'Ilyr of the Nine Lamps', 'Mage, high attack', 'Grand wizard of the desert. All nine lamps have opinions. Your own spells recharge faster.', [400, 38, 0, 'Reach', 4], [['lampbolt', 'Lamp Bolt', 'You aim. One bright bolt that no armor stops.'], ['flare', 'Ninefold Flare', 'You aim. Nine lamps burst on one place.']]],
  ];
  $('four').innerHTML = heroes.map(([id, name, role, text, [health, damage, held, far, tiles], spells]) =>
    `<article><div class="pic"><img loading="lazy" src="img/${id}.webp" alt="${name}"></div><h3>${name}</h3><p class="role">${role}</p><p>${text}</p><dl>${[['Health', health], ['Damage', damage], ['Holds', held], [far, tiles]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><ul>${spells.map(([art, n, t]) => `<li><img src="img/i-${art}.webp" alt=""><span><b>${n}</b>${t}</span></li>`).join('')}</ul></article>`).join('');

  const book = [
    ['emberfall', 'Emberfall', 'A pillar of fire bursts out of the ground. Rain weakens it, a gale spreads it.'],
    ['rimegrip', 'Rimegrip', 'Frost slows everyone who walks on it. Better in the snow.'],
    ['wellspring', 'Heal', 'Clear water rises and heals everyone on your side who stands in it.'],
    ['rotbloom', 'Rotbloom', 'A rotting pool poisons whoever walks through. Armor does not help.'],
    ['stonewarden', 'Stoneguard', 'A stone guardian blocks the road and takes your orders.'],
  ];
  $('book').innerHTML = book.map(([art, n, t]) => `<li><img loading="lazy" src="img/i-${art}.webp" alt=""><h3>${n}</h3><p>${t}</p></li>`).join('');

  // The clips play while they are on the screen, and only load then.
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const watch = new IntersectionObserver(list => list.forEach(({target: v, isIntersecting: on}) => {
    if (!on) return v.pause();
    v.play().catch(() => { v.controls = true; });  // an iPhone that saves power wants a tap first
  }), {threshold: .35});
  document.querySelectorAll('.clips video').forEach(v => { v.muted = true; if (calm) v.controls = true; else watch.observe(v); });
}
