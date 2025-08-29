// Les Vrais Noobs — Round‑robin + animations
let players = [];
let currentPlayerIndex = 0;
let currentDeck = [];
let lastCard = null;
let activeCategory = null;

// Questions (50 par catégorie)
const decks = {
  "Soft": [{"q": "Raconte ta dernière petite honte qui te fait rire aujourd’hui.", "s": 1}, {"q": "Montre l’emoji que tu utilises beaucoup trop et explique pourquoi.", "s": 1}, {"q": "Fais un high‑five au ralenti avec {player}.", "s": 1}, {"q": "Quelle appli tu ouvres dès le réveil ?", "s": 1}, {"q": "Imite pendant 5 secondes un prof/chef/célébrité.", "s": 1}, {"q": "Quelle est ta boisson fétiche en soirée ?", "s": 1}, {"q": "Partage un souvenir de vacances qui te rend nostalgique.", "s": 1}, {"q": "Fais une grimace et garde‑la 3 secondes.", "s": 1}, {"q": "Ton dernier achat inutile mais satisfaisant ?", "s": 1}, {"q": "Raconte un fou rire mémorable.", "s": 1}, {"q": "Fais un toast à {player} avec une phrase stylée.", "s": 1}, {"q": "Quel surnom te poursuit encore ?", "s": 1}, {"q": "Si tu gagnes 1M€ demain, 1ʳᵉ dépense ?", "s": 1}, {"q": "Quel est ton film réconfort ultime ?", "s": 1}, {"q": "Ton plaisir coupable musical ? Chante 5s.", "s": 1}, {"q": "Imite le bruit d’un objet du quotidien.", "s": 1}, {"q": "Quel talent inutile tu maîtrises ?", "s": 1}, {"q": "Offre un compliment sincère à {player}.", "s": 1}, {"q": "Raconte un fail de cuisine.", "s": 1}, {"q": "Ton top 3 snacks de soirée ?", "s": 1}, {"q": "Lis (si ok) le 3ᵉ message de ta discussion épinglée.", "s": 1}, {"q": "Fais une courte danse de victoire.", "s": 1}, {"q": "Quel est ton meilleur conseil anti-galère ?", "s": 1}, {"q": "Montre ton fond d’écran et explique‑le.", "s": 1}, {"q": "Fais une mini pub improvisée pour {player}.", "s": 1}, {"q": "Quelle série tu recommandes à tout le monde ?", "s": 1}, {"q": "Raconte un souvenir d’enfance drôle.", "s": 1}, {"q": "Quel est ton mot/expression fétiche ?", "s": 1}, {"q": "Décris ta tenue de confort ultime.", "s": 1}, {"q": "Ton plus beau moment récent ?", "s": 1}, {"q": "Fais un clin d’œil exagéré à {player}.", "s": 1}, {"q": "Qui ici te fait le plus rire ?", "s": 1}, {"q": "Raconte un moment « j’ai ri au mauvais endroit ».", "s": 1}, {"q": "Ton parfum/odeur préférée ?", "s": 1}, {"q": "Partage une astuce de productivité (ou pas).", "s": 1}, {"q": "Chante le refrain d’un tube d’ado (7s).", "s": 1}, {"q": "Fais une photo selfie drôle avec {player}.", "s": 1}, {"q": "Ton gif ou sticker préféré pour répondre ?", "s": 1}, {"q": "Quelle appli tu supprimerais volontiers ?", "s": 1}, {"q": "Fais un mini beatbox 5 secondes.", "s": 1}, {"q": "Raconte ton premier job/mission galère.", "s": 1}, {"q": "Quelle compétence tu veux apprendre cette année ?", "s": 1}, {"q": "Ton meilleur souvenir avec {player}.", "s": 1}, {"q": "Raconte un rêve bizarre mais pas effrayant.", "s": 1}, {"q": "Quelle musique te met instantanément de bonne humeur ?", "s": 1}, {"q": "Écris « tu es iconique » à {player} (si ok).", "s": 1}, {"q": "Décris ta journée parfaite sans boulot/école.", "s": 1}, {"q": "Ton meilleur hack cuisine express ?", "s": 1}, {"q": "Échange ta place avec {player}.", "s": 1}, {"q": "Complète : « Ce groupe est imbattable à… »", "s": 1}, {"q": "Fais un check collectif avec tout le monde.", "s": 1}],
  "Hot": [{"q": "Qui t’a déjà fait un crush ici (avouable) ?", "s": 2}, {"q": "Ton premier baiser : quand/où ?", "s": 2}, {"q": "Regarde {player} dans les yeux 8s sans parler.", "s": 2}, {"q": "Quel compliment charme te fait le plus d’effet ?", "s": 2}, {"q": "As‑tu déjà ghosté quelqu’un ? Pourquoi ?", "s": 2}, {"q": "Raconte un date gênant… devenu drôle après coup.", "s": 2}, {"q": "Décris ton style de drague en 3 mots.", "s": 2}, {"q": "Choisis un duo pour un mini slow de 10s (si ok).", "s": 2}, {"q": "Envoie un ❤️ à {player} (si ok).", "s": 2}, {"q": "Quel ‘ick’ immédiat en date ?", "s": 2}, {"q": "Ton meilleur atout pour plaire selon tes amis ?", "s": 2}, {"q": "Qui ici embrasserait le mieux (à ton avis) ?", "s": 2}, {"q": "Ton pire message envoyé à un crush ?", "s": 2}, {"q": "As‑tu déjà stalké un ex/crush ?", "s": 2}, {"q": "Quel parfum/odeur te fait fondre ?", "s": 2}, {"q": "Offre un compliment charmant à {player}.", "s": 2}, {"q": "Quelle chanson te met en mode flirt instantané ?", "s": 2}, {"q": "Ton plus beau souvenir de baiser (sans détails).", "s": 2}, {"q": "Choisis quelqu’un pour une danse collée 8s (si ok).", "s": 2}, {"q": "Quel est ton ‘green flag’ principal ?", "s": 2}, {"q": "À quoi ressemble ton date parfait en 15s ?", "s": 2}, {"q": "As‑tu déjà fait semblant d’aimer un date ?", "s": 2}, {"q": "Ton moment le plus spontané en rendez‑vous ?", "s": 2}, {"q": "Demande à {player} un compliment et accepte‑le.", "s": 2}, {"q": "Ton emoji flirt préféré ?", "s": 2}, {"q": "As‑tu déjà regretté un ghost ?", "s": 2}, {"q": "Que regardes‑tu en premier chez quelqu’un ?", "s": 2}, {"q": "Qui te met facilement le sourire ici ?", "s": 2}, {"q": "As‑tu déjà eu un crush sur un(e) prof/collègue ?", "s": 2}, {"q": "Raconte une soirée où tu t’es senti(e) irrésistible.", "s": 2}, {"q": "Quelle tenue te donne confiance +++ ?", "s": 2}, {"q": "Fais un ‘charme walk’ de 5s.", "s": 2}, {"q": "Complimente la voix de {player}.", "s": 2}, {"q": "Ton meilleur ‘icebreaker’ en DM ?", "s": 2}, {"q": "Lis (si ok) un DM drague mignon reçu.", "s": 2}, {"q": "As‑tu déjà texté « t’es là ? » à 2h du matin ?", "s": 2}, {"q": "Qui choisirais‑tu comme coach love ici ?", "s": 2}, {"q": "Fais un check complice avec {player}.", "s": 2}, {"q": "Ton endroit préféré pour un premier baiser ?", "s": 2}, {"q": "Raconte un râteau cocasse (sans méchanceté).", "s": 2}, {"q": "Quelle règle d’or en séduction ?", "s": 2}, {"q": "Quel regard te fait perdre tes moyens ?", "s": 2}, {"q": "Avec qui ferais‑tu un duo karaoké sensuel ?", "s": 2}, {"q": "Décris une scène romantique idéale (soft).", "s": 2}, {"q": "Ton ‘péché mignon’ en amour ?", "s": 2}, {"q": "As‑tu déjà eu un crush inattendu dans le groupe ?", "s": 2}, {"q": "Quel compliment romantique tu aimerais recevoir plus ?", "s": 2}, {"q": "Fais un toast « aux étincelles » avec {player}.", "s": 2}, {"q": "Quelle playlist mets‑tu pour un date ?", "s": 2}, {"q": "Ton plus mignon surnom reçu ?", "s": 2}, {"q": "Quel est ton plus beau souvenir de câlins (soft) ?", "s": 2}],
  "Ultra Spicy": [{"q": "(Consentement) Oserais‑tu embrasser quelqu’un ici ? Qui ?", "s": 3}, {"q": "As‑tu déjà envoyé un message très chaud (sans détail) ?", "s": 3}, {"q": "Quel est l’endroit le plus audacieux où tu as embrassé ?", "s": 3}, {"q": "Quel est un fantasme soft que tu assumes partager ?", "s": 3}, {"q": "Choisis {player} pour un massage épaules 15s (si ok).", "s": 3}, {"q": "As‑tu déjà été surpris(e) en train de flirter fort ?", "s": 3}, {"q": "Danse proche de {player} 8s (si ok).", "s": 3}, {"q": "Quel est ton compliment intime préféré ?", "s": 3}, {"q": "Ton ‘hard no’ absolu en intimité ?", "s": 3}, {"q": "Ton ‘safe rule’ en soirée quand ça chauffe ?", "s": 3}, {"q": "Fais un eye contact interdit 7s avec {player}.", "s": 3}, {"q": "As‑tu déjà eu un deal ‘friends‑with‑benefits’ ?", "s": 3}, {"q": "Raconte une honte romantique‑hot (soft) devenue drôle.", "s": 3}, {"q": "Écris à {player} : « je te dois un secret » (si ok).", "s": 3}, {"q": "Ton endroit préféré pour être embrassé(e) ?", "s": 3}, {"q": "As‑tu déjà joué un rôle‑play marrant ?", "s": 3}, {"q": "Qui ici t’intimide (dans le bon sens) ?", "s": 3}, {"q": "Quel vêtement te rend dangereusement confiant(e) ?", "s": 3}, {"q": "Ton top 3 ‘turn‑ons’ non explicites ?", "s": 3}, {"q": "Ton meilleur souvenir de baiser intense (soft).", "s": 3}, {"q": "As‑tu déjà regretté un rapprochement ?", "s": 3}, {"q": "Fais un toast « au danger délicieux » avec {player}.", "s": 3}, {"q": "Décris un scénario spicy… version PG‑13.", "s": 3}, {"q": "Quelle bourde de message a tout fait capoter ?", "s": 3}, {"q": "As‑tu déjà quitté un rendez‑vous : ‘nope’ ?", "s": 3}, {"q": "Qui serait ton partenaire pour un jeu de rôle romantique ?", "s": 3}, {"q": "Ton compliment intime que tu veux entendre plus souvent ?", "s": 3}, {"q": "Raconte une tension trop palpable pour être ignorée.", "s": 3}, {"q": "Qui choisirais‑tu pour une danse lente d’1 min (si ok) ?", "s": 3}, {"q": "As‑tu déjà testé une app de rencontre juste par curiosité ?", "s": 3}, {"q": "Ton meilleur conseil pour garder la tête froide quand ça chauffe ?", "s": 3}, {"q": "Choisis un duo pour mimer une scène cinéma sensuelle (soft).", "s": 3}, {"q": "Ton souvenir le plus spicy sans trop de détails.", "s": 3}, {"q": "Écris une phrase mystérieuse à {player} (si ok).", "s": 3}, {"q": "Préféres‑tu initiative ou douceur ? Explique.", "s": 3}, {"q": "Ton regard ‘interdit’ : montre‑le 3 secondes.", "s": 3}, {"q": "Qui inviterais‑tu pour un ‘verre de minuit’ ?", "s": 3}, {"q": "As‑tu déjà fait un pari flirté en soirée ?", "s": 3}, {"q": "Ton compliment reçu le plus marquant ?", "s": 3}, {"q": "Quel secret de séduction appris tard ?", "s": 3}, {"q": "As‑tu déjà eu un baiser de cinéma sous la pluie ?", "s": 3}, {"q": "Qui ici a une énergie dangereusement attirante ?", "s": 3}, {"q": "Montre ton ‘smirk’ (sourire coupable) à {player}.", "s": 3}, {"q": "Quel est ton souvenir romantique le plus « film » ?", "s": 3}, {"q": "As‑tu déjà proposé un ‘après’ de manière stylée ?", "s": 3}, {"q": "Décris ton slow préféré (ambiance, musique).", "s": 3}, {"q": "Quel regard ici te met K.O. ?", "s": 3}, {"q": "Ose un pas de danse très proche avec {player} (si ok).", "s": 3}, {"q": "Quelle est ta limite non négociable ?", "s": 3}, {"q": "Choisis quelqu’un pour un duo de selfies ‘hot vibes’ (soft).", "s": 3}, {"q": "Quelle phrase te fait craquer immédiatement ?", "s": 3}]
};

const playerInput = document.getElementById('playerInput');
const savePlayersBtn = document.getElementById('savePlayersBtn');
const playersDiv = document.getElementById('players');
const categoriesDiv = document.getElementById('categories');
const cardDiv = document.getElementById('card');
const nextBtn = document.getElementById('nextBtn');
const refuseBtn = document.getElementById('refuseBtn');
const turnName = document.getElementById('turnName');

savePlayersBtn.addEventListener('click', savePlayers);
nextBtn.addEventListener('click', nextCard);
refuseBtn.addEventListener('click', refuseCard);

// Build categories
for (let cat of Object.keys(decks)) {
  const el = document.createElement('div');
  el.className = 'category';
  el.textContent = cat;
  el.addEventListener('click', () => selectCategory(cat, el));
  categoriesDiv.appendChild(el);
}

function savePlayers() {
  const input = playerInput.value.trim();
  players = input.split(',').map(p => p.trim()).filter(Boolean);
  localStorage.setItem('players', JSON.stringify(players));
  currentPlayerIndex = 0;
  renderPlayers();
  updateTurnName();
}

function renderPlayers() {
  playersDiv.innerHTML = '';
  players.forEach((p, i) => {
    const c = document.createElement('div');
    c.className = 'chip' + (i === currentPlayerIndex ? ' active' : '');
    c.textContent = p;
    playersDiv.appendChild(c);
  });
}

function updateTurnName(){
  if(players.length===0){turnName.textContent='—';return;}
  turnName.textContent = players[currentPlayerIndex];
}

function selectCategory(cat, el) {
  activeCategory = cat;
  currentDeck = decks[cat].map(c => ({...c, cat}));
  shuffle(currentDeck);
  [...categoriesDiv.children].forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  showCard('Catégorie « ' + cat + ' » sélectionnée. Appuie sur Suivant.');
}

function randomOtherPlayer(exceptIndex) {
  if(players.length<=1) return 'un joueur';
  let idx;
  do { idx = Math.floor(Math.random()*players.length); }
  while(idx===exceptIndex);
  return players[idx];
}

function nextCard() {
  if (players.length === 0) { showCard('Ajoute d\'abord des joueurs.'); return; }
  if (!activeCategory) { showCard('Choisis une catégorie.'); return; }
  if (currentDeck.length === 0) { showCard('Plus de cartes dans « ' + activeCategory + ' ». Re‑sélectionne la catégorie.'); return; }

  const current = players[currentPlayerIndex];
  lastCard = currentDeck.shift();
  const sips = Math.floor(Math.random()*6)+2; // 2..7
  const text = lastCard.q.replace(/\{player\}/g, randomOtherPlayer(currentPlayerIndex));
  showCard(current + ' • ' + text + '  (Refus → ' + sips + ' gorgées)');
  nextTurn();
}

function refuseCard() {
  if(players.length===0) return;
  const current = players[currentPlayerIndex];
  const sips = Math.floor(Math.random()*6)+2;
  showCard(current + ' a refusé 😅 → ' + sips + ' gorgées !');
  nextTurn();
}

function nextTurn() {
  if(players.length===0) return;
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  renderPlayers();
  updateTurnName();
}

function showCard(text) {
  cardDiv.classList.remove('animate');
  void cardDiv.offsetWidth; // restart animation
  cardDiv.textContent = text;
  cardDiv.classList.add('animate');
}

function shuffle(a) {
  for (let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

// Init
window.addEventListener('load', () => {
  const saved = localStorage.getItem('players');
  if (saved) { players = JSON.parse(saved); }
  renderPlayers();
  updateTurnName();
});
