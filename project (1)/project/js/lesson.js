
const somInput = document.getElementById('som');
const usdInput = document.getElementById('usd');
const eurInput = document.getElementById('eur');

const usdRate = 85;
const eurRate = 95;

function fromSom() {
  const som = parseFloat(somInput.value);
  if (isNaN(som)) {
    usdInput.value = '';
    eurInput.value = '';
    return;
  }
  usdInput.value = (som / usdRate).toFixed(2);
  eurInput.value = (som / eurRate).toFixed(2);
}

function fromUsd() {
  const usd = parseFloat(usdInput.value);
  if (isNaN(usd)) {
    somInput.value = '';
    eurInput.value = '';
    return;
  }
  somInput.value = (usd * usdRate).toFixed(2);
  eurInput.value = (usd * usdRate / eurRate).toFixed(2);
}

function fromEur() {
  const eur = parseFloat(eurInput.value);
  if (isNaN(eur)) {
    somInput.value = '';
    usdInput.value = '';
    return;
  }
  somInput.value = (eur * eurRate).toFixed(2);
  usdInput.value = (eur * eurRate / usdRate).toFixed(2);
}

if (somInput && usdInput && eurInput) {
  somInput.addEventListener('input', fromSom);
  usdInput.addEventListener('input', fromUsd);
  eurInput.addEventListener('input', fromEur);
}


let currentId = 1;
const totalCards = 200;
const cardDiv = document.querySelector('.card');

async function loadCard(id) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`);
    if (!res.ok) throw new Error('ошибка загрузки');
    const photo = await res.json();
    if (cardDiv) cardDiv.innerHTML = `<img src="${photo.url}" style="width:100%; border-radius:16px;">`;
  } catch (err) {
    console.error(err);
    if (cardDiv) cardDiv.innerHTML = '<p>не удалось загрузить</p>';
  }
}

function changeCard(step) {
  let newId = currentId + step;
  if (newId < 1) newId = totalCards;
  if (newId > totalCards) newId = 1;
  currentId = newId;
  loadCard(currentId);
}

const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
if (prevBtn && nextBtn && cardDiv) {
  prevBtn.onclick = () => changeCard(-1);
  nextBtn.onclick = () => changeCard(1);
  loadCard(1);
}

async function fetchPostsToConsole() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!res.ok) throw new Error('ошибка');
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error('не удалось загрузить посты', err);
  }
}
fetchPostsToConsole();


const postsContainer = document.getElementById('postsContainer');
if (postsContainer) {
  async function renderPosts() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) throw new Error('ошибка http');
      const posts = await response.json();
      postsContainer.innerHTML = posts.map(post => `
        <div class="post-card">
          <img src="https://picsum.photos/id/${post.id}/300/200" alt="img">
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        </div>
      `).join('');
    } catch (error) {
      console.error(error);
      postsContainer.innerHTML = '<p class="error">не удалось загрузить посты</p>';
    }
  }
  renderPosts();
}