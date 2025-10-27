function createCard(title, price, features) {
  const card = document.createElement('div');
  card.className = 'pricing';

  const titleEl = document.createElement('h2');
  titleEl.className = 'title';
  titleEl.textContent = title;

  const priceEl = document.createElement('p');
  priceEl.className = 'price';
  priceEl.textContent = price;

  const list = document.createElement('ul');
  list.className = 'features';
  features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    list.appendChild(li);
  });

  const button = document.createElement('button');
  button.className = 'btn';
  button.textContent = 'Start Trial';
  button.addEventListener('click', () => {
    alert(`You selected the ${title} plan!`);
  });

  card.append(titleEl, priceEl, list, button);
  return card;
}

// Exemple d'utilisation du composant
const app = document.getElementById('app');
const basicCard = createCard('Basic Plan', '$9.99 /month', [
  '1 GB Storage',
  'Basic Support',
  'All Core Features'
]);
const proCard = createCard('Pro Plan', '$19.99 /month', [
  '10 GB Storage',
  'Priority Support',
  'All Pro Features'
]);

app.appendChild(basicCard);
app.appendChild(proCard);