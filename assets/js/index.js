var html = document.querySelector('html');
var toggleBtn = document.querySelector('#theme-toggle-button');
if (localStorage.getItem('theme') === 'dark') {
  html.classList.add('dark');
} else {
  html.classList.remove('dark');
}
toggleBtn.addEventListener('click', function () {
  html.classList.toggle('dark');
  if (html.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});
var menuLinks = document.querySelectorAll('.nav-links a');
menuLinks.forEach(function(link) {
    link.addEventListener('click', function () {
        menuLinks.forEach(function (l) {
            l.classList.remove('active');
        });
        this.classList.add('active');
        this.blur();
    });
});
var settingBtn = document.querySelector('button#settings-toggle');
var settingsSidebar = document.querySelector('div#settings-sidebar');
settingBtn.addEventListener('click', function () {
  settingBtn.classList.add('hidden');
  settingsSidebar.classList.remove('translate-x-full');
});
var closeSettings = document.querySelector('button#close-settings');
closeSettings.addEventListener('click', function () {
  settingBtn.classList.remove('hidden');
  settingsSidebar.classList.add('translate-x-full');
});

var body = document.querySelector('body');
var alexandriaFont = document.querySelector('#alexandria');
var tajawalFont = document.querySelector('#tajawal');
var cairoFont = document.querySelector('#cairo');
var fontButtons = document.querySelectorAll('.font-option');
function setFont(fontName) {
  body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
  body.classList.add(fontName);
  localStorage.setItem('font', fontName);
}
function checkedMark(activeButton) {
  fontButtons.forEach(function (button) {
    button.setAttribute('aria-checked', 'false');
    button.classList.remove('active');
  });
  activeButton.setAttribute('aria-checked', 'true');
  activeButton.classList.add('active');
}
var savedFont = localStorage.getItem('font');
if (savedFont) {
  setFont(savedFont);
  if (savedFont === 'font-alexandria') {
    checkedMark(alexandriaFont);
  } else if (savedFont === 'font-tajawal') {
    checkedMark(tajawalFont);
  } else if (savedFont === 'font-cairo') {
    checkedMark(cairoFont);
  }
} else {
  setFont('font-tajawal');
  checkedMark(tajawalFont);
}
alexandriaFont.addEventListener('click', function () {
  setFont('font-alexandria');
  checkedMark(alexandriaFont);
});
tajawalFont.addEventListener('click', function () {
  setFont('font-tajawal');
  checkedMark(tajawalFont);
});
cairoFont.addEventListener('click', function () {
  setFont('font-cairo');
  checkedMark(cairoFont);
});

var purpleBtn = document.getElementById('purple');
var pinkBtn = document.getElementById('pink');
var greenBtn = document.getElementById('green');
var blueBtn = document.getElementById('blue');
var redBtn = document.getElementById('red');
var orangeBtn = document.getElementById('orange');
function changeThemeColor(primary, secondary, accent) {
  document.documentElement.style.setProperty('--color-primary', primary);
  document.documentElement.style.setProperty('--color-secondary', secondary);
  document.documentElement.style.setProperty('--color-accent', accent);
  localStorage.setItem('primaryColor', primary);
  localStorage.setItem('secondaryColor', secondary);
  localStorage.setItem('accentColor', accent);
}
purpleBtn.addEventListener('click', function () {
  changeThemeColor('#6366f1', '#8b5cf6', 'oklch(71.4% .203 305.504)');
});
pinkBtn.addEventListener('click', function () {
  changeThemeColor('#ec4999', '#fb8932', '#f97317');
});
greenBtn.addEventListener('click', function () {
  changeThemeColor(
    'oklch(59.6% .145 163.225)',
    'oklch(69.6% .17 162.48)',
    'oklch(76.5% .177 163.223)',
  );
});
blueBtn.addEventListener('click', function () {
  changeThemeColor('#3a85f5', '#2d99ea', '#1bcae6');
});
redBtn.addEventListener('click', function () {
  changeThemeColor('#f04445', '#f24155', '#f43f5e');
});
orangeBtn.addEventListener('click', function () {
  changeThemeColor('#f59e0b', '#f07b0c', '#ea590c');
});
var savedPrimary = localStorage.getItem('primaryColor');
var savedSecondary = localStorage.getItem('secondaryColor');
var savedAccent = localStorage.getItem('accentColor');
if (savedPrimary && savedSecondary && savedAccent) {
  document.documentElement.style.setProperty('--color-primary', savedPrimary);
  document.documentElement.style.setProperty(
    '--color-secondary',
    savedSecondary,
  );
  document.documentElement.style.setProperty('--color-accent', savedAccent);
}
var reset = document.querySelector('#reset-settings');
reset.addEventListener('click', function () {
  changeThemeColor('#6366f1', '#8b5cf6', 'oklch(71.4% .203 305.504)');
  setFont('font-tajawal');
  checkedMark(tajawalFont);
});
var filterButtons = document.querySelectorAll('.portfolio-filter');
var portfolioItems = document.querySelectorAll('.portfolio-item');
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var filterValue = button.dataset.filter;
    filterButtons.forEach(function (btn) {
      btn.classList.remove(
        'bg-linear-to-r',
        'from-primary',
        'to-secondary',
        'text-white',
        'shadow-lg',
        'hover:shadow-primary/50',
      );
      btn.classList.add(
        'bg-white',
        'dark:bg-slate-800',
        'text-slate-600',
        'dark:text-slate-300',
      );
    });
    button.classList.add(
      'bg-linear-to-r',
      'from-primary',
      'to-secondary',
      'text-white',
      'shadow-lg',
      'shadow-primary/50',
    );
    button.classList.remove(
      'bg-white',
      'dark:bg-slate-800',
      'text-slate-600',
      'dark:text-slate-300',
    );
    portfolioItems.forEach(function (item) {
      if (filterValue === 'all' || item.dataset.category === filterValue) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

var carousel = document.getElementById('testimonials-carousel');
var cards = document.querySelectorAll('.testimonial-card');
var nextBtn = document.getElementById('next-testimonial');
var prevBtn = document.getElementById('prev-testimonial');
var indicators = document.querySelectorAll('.carousel-indicator');
var currentIndex = 0;
var maxIndex = cards.length - 3;
function moveCarousel() {
  var cardWidth = cards[0].offsetWidth;
  carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;
  indicators.forEach(function (indicator) {
    indicator.classList.remove('bg-accent');
    indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
    indicator.setAttribute('aria-selected', 'false');
  });
  indicators[currentIndex].classList.add('bg-accent');
  indicators[currentIndex].classList.remove('bg-slate-400','dark:bg-slate-600');
  indicators[currentIndex].setAttribute('aria-selected', 'true');
}
nextBtn.addEventListener('click', function () {
  currentIndex++;
  if (currentIndex > maxIndex) {
    currentIndex = 0;
  }
  moveCarousel();
});
prevBtn.addEventListener('click', function () {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = maxIndex;
  }
  moveCarousel();
});

var scrollBtn = document.getElementById('scroll-to-top');
window.addEventListener('scroll', function(){
    if(window.scrollY > 350){
        scrollBtn.classList.remove('opacity-0','invisible');
        scrollBtn.classList.add('opacity-100','visible');
    }else{
        scrollBtn.classList.add('opacity-0','invisible');
        scrollBtn.classList.remove('opacity-100','visible');
    }
});
scrollBtn.addEventListener('click', function(){
    window.scrollTo({top: 0,behavior: 'smooth'});
});