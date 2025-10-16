'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const header = document.querySelector('.header');
const tabsContent = document.querySelectorAll('.operations__content');
const nav = document.querySelector('.nav');
const body = document.querySelector('body');
const allSections = document.querySelectorAll('.section');
const allImgs = document.querySelectorAll('.features__img');
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const logo = document.querySelector('.nav__logo');

const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const tabs = document.querySelectorAll('.operations__tab');
const btnRight = document.querySelector('.slider__btn--right');
const btnLeft = document.querySelector('.slider__btn--left');

const section1 = document.querySelector('#section--1');
const tabsContainer = document.querySelector('.operations__tab-container');
const dotsContainer = document.querySelector('.dots');

const message = document.createElement('div');

///////////////////////////////////////
// Modal Window
const noScroll = function (method) {
  const scrollBarWidth =
    window.innerWidth - document.documentElement.clientWidth;
};

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
///////////////////////////////////////

///////////////////////////////////////
// Cookies Message
message.classList.add('cookie-message');

message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class = "btn btn--close-cookie">Got it!</button>';

header.append(message);

document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    message.remove();
  });

message.style.backgroundColor = '#37383d';
message.style.position = 'fixed';
message.style.bottom = 0;
message.style.zIndex = 90;

message.style.height =
  Number.parseFloat(getComputedStyle(message).height) + 30 + 'px';
///////////////////////////////////////

///////////////////////////////////////
// Smooth Scrolling ('Learn more' Button)
btnScrollTo.addEventListener('click', function (e) {
  section1.scrollIntoView({ behavior: 'smooth' });
});
///////////////////////////////////////

///////////////////////////////////////
// Page Navigation (Header Nav)
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();

  if (e.target.classList.contains('nav__link')) {
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

logo.addEventListener('click', function (e) {
  e.preventDefault();
  header.scrollIntoView({ behavior: 'smooth' });
});
///////////////////////////////////////

///////////////////////////////////////
// Tab Component
tabsContainer.addEventListener('click', function (e) {
  // Storing Clicked Tab Button:
  const clicked = e.target.closest('.operations__tab');

  // Tab Buttons:
  if (!clicked) return; // If parent outside button is clicked
  // Removing active class in every tab button
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  // Adding active class on clicked tab button
  clicked.classList.add('operations__tab--active');

  // Content:
  // Removing active class in every tab content
  tabsContent.forEach(cont =>
    cont.classList.remove('operations__content--active')
  );
  // Adding active class on clicked tab content
  document
    .querySelector(`.operations__content--${clicked.getAttribute('data-tab')}`)
    .classList.add('operations__content--active');
});
///////////////////////////////////////

///////////////////////////////////////
// Menu Fade Animation
const handleHover = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    siblings.forEach(el => {
      if (el !== link) el.style.opacity = this;
    });
    logo.style.opacity = this;
  }
};

nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));
///////////////////////////////////////

///////////////////////////////////////
// Sticky Nav Bar
// Getting nav's height:
const navHeight = nav.getBoundingClientRect().height;

const stickyNav = function (entries) {
  const [entry] = entries;
  // If header is not intersecting the viewport (I'm not seeing it):
  if (!entry.isIntersecting) {
    // Add 'sticky' class:
    nav.classList.add('sticky');
  } else {
    // If I'm seeing the header, remove 'sticky' class:
    nav.classList.remove('sticky');
  }
};

const headerObserver = new IntersectionObserver(stickyNav, {
  root: null, // I want the intersection between header and the viewport
  threshold: 0,
  rootMargin: `-${navHeight}px`, // Before reaching the threshold
});
headerObserver.observe(header);
///////////////////////////////////////

///////////////////////////////////////
// Elements revealing on scroll
const revealSection = function (entries, observer) {
  entries.forEach(entry => {
    // Guard clause:
    if (!entry.isIntersecting) return;
    // If there is intersection I remove 'hidden' class:
    entry.target.classList.remove('section--hidden');
    // Stop observing the element that already intersected the viewport:
    observer.unobserve(entry.target);
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.2,
});

allSections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});
///////////////////////////////////////

///////////////////////////////////////
// Lazy Loading Images
const revealImg = function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.src = entry.target.dataset.src;

    entry.target.addEventListener('load', function () {
      // Removing blur filter
      this.classList.remove('lazy-img');
    });

    observer.unobserve(entry.target);
  });
};

const imgsObserver = new IntersectionObserver(revealImg, {
  root: null,
  threshold: 0.5,
});

allImgs.forEach(function (img) {
  imgsObserver.observe(img);
});
///////////////////////////////////////

///////////////////////////////////////
// Slider
let currentSlide = 0;
const maxSlide = slides.length - 1;

// Functions
const createDots = function () {
  slides.forEach(function (_, i) {
    dotsContainer.insertAdjacentHTML(
      'beforeend',
      `<button class="dots__dot" data-slide="${i}"></button>`
    );
  });
};
createDots();

const activeDotSlides = function (slide) {
  document
    .querySelectorAll('.dots__dot')
    .forEach(dot => dot.classList.remove('dots__dot--active'));
  document
    .querySelector(`[data-slide="${slide}"]`)
    .classList.add('dots__dot--active');
};
activeDotSlides(0);

const slidesMove = function (move) {
  slides.forEach((slide, i) => {
    slide.style.transform = `translateX(${(i - move) * 100}%)`;
  });
};
slidesMove(0);

// Next slide
const nextSlide = function () {
  if (currentSlide === maxSlide) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }

  slidesMove(currentSlide);

  activeDotSlides(currentSlide);
};

// Previous slide
const prevSlide = function () {
  if (currentSlide === 0) {
    currentSlide = maxSlide;
  } else {
    currentSlide--;
  }

  slidesMove(currentSlide);

  activeDotSlides(currentSlide);
};

// Event Handlers
btnRight.addEventListener('click', nextSlide);
btnLeft.addEventListener('click', prevSlide);

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

dotsContainer.addEventListener('click', function (e) {
  if (e.target.classList.contains('dots__dot')) {
    currentSlide = e.target.dataset.slide;

    slidesMove(currentSlide);

    activeDotSlides(currentSlide);
  }
});
