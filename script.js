// Mega
document.querySelectorAll(".dropdown").forEach(dropdown => {

  const menu = dropdown.querySelector(".dropdown-menu");
  const trigger = dropdown.querySelector(".dropdown-toggle");

  const categories = dropdown.querySelectorAll(".category");
  const groups = dropdown.querySelectorAll(".item-group");
  const items = dropdown.querySelectorAll(".item");
  const previews = dropdown.querySelectorAll(".preview-box");

  // LEFT to CENTER
  categories.forEach(cat => {
    cat.addEventListener("click", () => {
      const selected = cat.dataset.category;

      // show correct group
      groups.forEach(g => g.classList.remove("active"));
      dropdown.querySelector(`.item-group[data-category="${selected}"]`)
        ?.classList.add("active");

      // highlight category
      categories.forEach(c => c.classList.remove("active"));
      cat.classList.add("active");

      // auto select first item
      dropdown.querySelector(`.item-group[data-category="${selected}"] .item`)
        ?.click();
    });
  });

  // CENTER to RIGHT
  items.forEach(item => {
    item.addEventListener("click", () => {
      const bike = item.dataset.bike;

      // highlight item
      items.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      // show preview
      previews.forEach(p => p.classList.remove("active"));
      dropdown.querySelector(`.preview-box[data-bike="${bike}"]`)
        ?.classList.add("active");
    });
  });

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = menu.classList.contains("show");

    document.querySelectorAll(".dropdown-menu").forEach(m => {
      m.classList.remove("show");
    });

    if (!isOpen) {
      menu.classList.add("show");

      dropdown.querySelector(".item-group.active .item")?.click();
    }
  });

  // PREVENT CLOSE ON INSIDE CLICK
  menu.addEventListener("click", (e) => {
    e.stopPropagation();
  });

});


// CLOSE WHEN CLICK OUTSIDE
document.addEventListener("click", (e) => {
  document.querySelectorAll(".dropdown").forEach(dropdown => {

    const trigger = dropdown.querySelector(".dropdown-toggle");
    const menu = dropdown.querySelector(".dropdown-menu");

    // if click is NOT on trigger AND NOT inside menu
    if (!trigger.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("show");
    }

  });
});

// NAVBAR ACTIVE STATE
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    links.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

const slides = document.querySelectorAll('.banner-bg');
const selectors = document.querySelectorAll('.selector-item');
const currentCounter = document.getElementById('current');
const totalCounter = document.getElementById('total');
const exploreButton = document.querySelector('.center-content');

let currentSlide = 0;
totalCounter.textContent = selectors.length;

function showSlide(index) {
  slides.forEach(slide => {
    slide.classList.remove('current');
    if (slide.dataset.type === 'video') {
      slide.querySelector('video').pause();
      slide.querySelector('video').currentTime = 0;
    }
  });

  selectors.forEach(sel => sel.classList.remove('active'));

  slides[index].classList.add('current');

  if (slides[index].dataset.type === 'video') {
    slides[index].querySelector('video').play();
    exploreButton.classList.remove('hidden'); // show button
  } else {
    exploreButton.classList.add('hidden'); // hide button on image
  }

  selectors[index].classList.add('active');
  currentCounter.textContent = index + 1;
  currentSlide = index;
}

selectors.forEach((sel, index) => {
  sel.addEventListener('click', () => showSlide(index));
});

setInterval(() => {
  let nextSlide = (currentSlide + 1) % slides.length;
  showSlide(nextSlide);
}, 30000);

showSlide(0);

document.querySelectorAll('.button1').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    ripple.style.cssText = [
      'position:absolute', 'border-radius:50%', 'pointer-events:none',
      'background:rgba(255,255,255,0.55)',
      'width:'  + size + 'px',
      'height:' + size + 'px',
      'left:'   + (e.clientX - rect.left - size / 2) + 'px',
      'top:'    + (e.clientY - rect.top  - size / 2) + 'px',
      'animation:rippleAnim 0.55s ease-out forwards'
    ].join(';');
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});


let index = 0;

function nextSlide() {
  index++;
  document.querySelector('.slides').style.transform =
    `translateX(-${index * 320}px)`;
}

let currentPosition = 0;

function scrollSlider(direction) {
    const slider = document.getElementById('product-slider');
    const activeItems = slider.querySelectorAll('.filter-item.active');

    if (activeItems.length <= 4) return;

    const maxScroll = activeItems.length - 4;

    currentPosition += direction;

    if (currentPosition < 0) currentPosition = 0;
    if (currentPosition > maxScroll) currentPosition = maxScroll;

    const itemWidth = activeItems[0].offsetWidth + 15;;
    const moveAmount = currentPosition * itemWidth;
    slider.style.transform = `translateX(-${moveAmount}px)`;

    updateProgressBar(currentPosition, maxScroll);
}

function filterSelection(category) {
    const items = document.querySelectorAll('.filter-item');
    const buttons = document.querySelectorAll('.nav-link');
    const slider = document.getElementById('product-slider');

    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category) {
            btn.classList.add('active');
        }
    });

    items.forEach(item => {
        item.classList.remove('active');

        if (item.classList.contains(category)) {
            item.classList.add('active');
        }
    });

    currentPosition = 0;
    slider.style.transform = `translateX(0)`;

    slider.offsetHeight;

    const activeItems = slider.querySelectorAll('.filter-item.active');
    const maxScroll = activeItems.length > 4 ? activeItems.length - 4 : 0;

    updateProgressBar(0, maxScroll);
}

function updateProgressBar(current, max) {
    const progress = document.getElementById('slider-progress');

    if (max === 0) {
        progress.style.width = "100%";
        progress.style.left = "0";
    } else {
        const percent = (current / max) * 70;
        progress.style.left = percent + "%";
        progress.style.width = "30%";
    }
}

window.onload = () => {
    filterSelection('all');
};

// parallex effect 

// window.addEventListener("scroll", () => {

//     const bg = document.querySelector(".fx-bg");
//     const wrapper = document.querySelector(".fx-wrapper-trigger");

//     const rect = wrapper.getBoundingClientRect();
//     const windowHeight = window.innerHeight;

//     let progress = 1 - (rect.top / windowHeight);

//     progress = Math.max(0, Math.min(1, progress));

//     let translateY = (1 - progress) * 100;

//     bg.style.transform = `translateY(${translateY}%)`;

// });