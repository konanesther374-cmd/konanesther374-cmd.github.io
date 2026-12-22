// 1. Menu burger sur téléphone
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  burger.textContent = navLinks.classList.contains('active') ? '✖' : '☰';
});

// Fermer le menu quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    burger.textContent = '☰';
  });
});

// 2. Effet machine à écrire
const mots = ["Développeuse Web", "Étudiante en Informatique", "Créatrice de contenu", "Future Dev Full-Stack"];
let motIndex = 0;
let lettreIndex = 0;
let efface = false;
const typingEl = document.getElementById('typing');

function taper() {
  const motActuel = mots[motIndex];
  if (!efface) {
    lettreIndex++;
    typingEl.textContent = motActuel.slice(0, lettreIndex);
    if (lettreIndex === motActuel.length) {
      efface = true;
      setTimeout(taper, 1500);
      return;
    }
  } else {
    lettreIndex--;
    typingEl.textContent = motActuel.slice(0, lettreIndex);
    if (lettreIndex === 0) {
      efface = false;
      motIndex = (motIndex + 1) % mots.length;
    }
  }
  setTimeout(taper, efface ? 50 : 100);
}
taper();

// 3. Formulaire de contact
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('msgOK').textContent = "✅ Merci ! Ton message a été envoyé, je te réponds vite ! 💌";
  this.reset();
});