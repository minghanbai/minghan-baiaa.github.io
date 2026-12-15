// 📁 main.js：W12 漢堡選單完成版（☰ 開、✕ 關）
const menuButton = document.querySelector('.menu-toggle');
const closeButton = document.querySelector('.menu-close');
const nav = document.querySelector('nav');

menuButton.addEventListener('click', () => {
  nav.classList.add('is-open');
  menuButton.setAttribute('aria-expanded', true);
});

closeButton.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', false);
});

// 點導覽連結就收起選單（W12 進階 3 改版：只登記在連結上）
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', false);
  });
});

// ⬇ 今天的燈箱程式，從這一行下面開始寫
// 📁 main.js（燈箱步驟 1：打開燈箱）
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const lightboxTitle = lightbox.querySelector('.lightbox-title');
const lightboxDesc = lightbox.querySelector('.lightbox-desc');
const openButtons = document.querySelectorAll('.work-open');

openButtons.forEach((button) => {
  button.addEventListener('click', () => {
    lightboxImg.src = button.dataset.img;
    lightboxImg.alt = button.dataset.title;
    lightboxTitle.textContent = button.dataset.title;
    lightboxDesc.textContent = button.dataset.desc;
    lightbox.showModal();
  });
});


// 📁 main.js（燈箱步驟 2：按 ✕ 關閉）
lightbox.querySelector('.lightbox-close')
  .addEventListener('click', () => {
    lightbox.close();
  });


  // 📁 main.js（燈箱步驟 3：點遮罩關閉）
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});