const btn = document.getElementById('btn');
const auteur = document.getElementById('autor');
const citation = document.querySelector('.quotesContent');
let panel = document.querySelector('.panel')
let burger = document.querySelector('.burger')

burger.addEventListener('click', () => {
  burger.classList.toggle('active')
  panel.classList.toggle('active-menu')
})

const menuLinks = document.querySelectorAll('.items');

menuLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    
    burger.classList.remove('active');
    panel.classList.remove('active-menu')
  });
});


function getQuote() {
  fetch('https://dummyjson.com/quotes/random')
    .then(res => res.json())
    .then(data => {
      auteur.textContent = data.author;
      citation.textContent = data.quote;
    })
    .catch(error => {
      console.error(error);
    });
}

btn.addEventListener('click', getQuote);

getQuote();