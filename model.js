
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a,b){
  // TODO 1 : distance euclidienne entre deux vecteurs de 10 nombres.

  let somme = 0;

  for (let i = 0; i < 10; i++) {
    somme += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(somme);
}


function classify(samples,v,k,maxDistance){
  // TODO 2 : calculer les distances, trier, prendre k voisins, compter les votes.

  if (samples.length < k) {
    throw new Error("Nombre d'exemples insuffisant.");
  }

  // Calculer les distances sans modifier le tableau initial
  const voisins = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Trier les exemples par distance croissante
  voisins.sort((a, b) => a.d - b.d);

  // Sélectionner les k exemples les plus proches
  const proches = voisins.slice(0, k);

  // Compter les votes pour chaque classe
  const votes = [0, 0, 0];

  for (const voisin of proches) {
    votes[voisin.label]++;
  }

  // Distance minimale
  const d = proches[0].d;

  // Rechercher le nombre maximal de votes
  const maxVotes = Math.max(...votes);

  // Vérifier si une classe possède strictement plus de la moitié des votes
  let label = votes.findIndex(vote => vote > k / 2);

  // Vérifier la distance maximale
  if (d > maxDistance || label === -1) {
    label = -1;
  }

  return { label, votes, d };
}
