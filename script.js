const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('active');
  siteNav.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('active');
    siteNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const recommendationGrid = document.querySelector('#recommendation-grid');
const recommendationsStatus = recommendationGrid?.querySelector('.recommendations-status');

const createLinkedInIcon = () => {
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('class', 'linkedin-mini');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');

  const background = document.createElementNS(namespace, 'rect');
  background.setAttribute('width', '24');
  background.setAttribute('height', '24');
  background.setAttribute('rx', '2');
  icon.append(background);

  const mark = document.createElementNS(namespace, 'path');
  mark.setAttribute('d', 'M7.1 9.1H4.7V18h2.4V9.1zm.1-2.8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0zM19.3 13.2c0-2.7-1.4-4-3.4-4a3 3 0 0 0-2.7 1.5V9.1H10.8V18h2.4v-4.4c0-1.2.2-2.3 1.7-2.3 1.4 0 1.4 1.3 1.4 2.4V18h2.4l.6-4.8z');
  mark.setAttribute('fill', 'white');
  icon.append(mark);

  return icon;
};

const loadRecommendations = async () => {
  try {
    const response = await fetch('recommendations.json');
    if (!response.ok) {
      throw new Error(`Recommendations request failed: ${response.status}`);
    }

    const recommendations = await response.json();
    if (!Array.isArray(recommendations)) {
      throw new TypeError('Recommendations data must be an array.');
    }

    const cards = document.createDocumentFragment();
    recommendations.forEach((recommendation) => {
      const card = document.createElement('article');
      card.className = 'recommendation-card reveal';

      const profile = document.createElement('div');
      profile.className = 'recommendation-profile';
      const photoColumn = document.createElement('div');
      photoColumn.className = 'recommendation-photo-column';
      let profileLink = null;

      if (recommendation.photo) {
        const photo = document.createElement('img');
        photo.className = 'recommendation-photo';
        photo.src = recommendation.photo;
        photo.alt = `Portrait of ${recommendation.name}`;
        photo.loading = 'lazy';
        photoColumn.append(photo);
      } else {
        const initials = recommendation.name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
          .join('')
          .toUpperCase();
        const placeholder = document.createElement('span');
        placeholder.className = 'recommendation-photo-placeholder';
        placeholder.textContent = initials;
        photoColumn.append(placeholder);
      }

      if (recommendation.linkedin) {
        profileLink = document.createElement('a');
        profileLink.className = 'recommendation-profile-link';
        profileLink.href = recommendation.linkedin;
        profileLink.target = '_blank';
        profileLink.rel = 'noopener noreferrer';
        profileLink.setAttribute('aria-label', `View ${recommendation.name}'s LinkedIn profile`);
        profileLink.append(createLinkedInIcon());
      }

      const identity = document.createElement('div');
      identity.className = 'recommendation-identity';
      const name = document.createElement('h3');
      name.textContent = recommendation.name;
      const nameRow = document.createElement('div');
      nameRow.className = 'recommendation-name-row';
      nameRow.append(name);
      if (profileLink) {
        nameRow.append(profileLink);
      }
      identity.append(nameRow);

      if (recommendation.headline) {
        const headline = document.createElement('p');
        headline.className = 'recommendation-headline';
        headline.textContent = recommendation.headline;
        identity.append(headline);
      }

      const date = document.createElement('p');
      date.className = 'recommendation-date';
      date.textContent = recommendation.date;
      identity.append(date);

      profile.append(photoColumn, identity);

      const quote = document.createElement('blockquote');
      quote.className = 'recommendation-text';
      quote.textContent = recommendation.text;
      card.append(profile, quote);
      cards.append(card);
    });

    recommendationGrid.replaceChildren(cards);
    recommendationGrid.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  } catch (error) {
    console.error('Unable to load recommendations.', error);
    if (recommendationsStatus) {
      recommendationsStatus.textContent = 'Recommendations are currently unavailable. Please try again later.';
      recommendationsStatus.setAttribute('role', 'alert');
    }
  }
};

if (recommendationGrid) {
  loadRecommendations();
}
