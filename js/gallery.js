// =====================================================================
// ЛР №7, завдання 1. Галерея зображень з модальним вікном basicLightbox
// 1) масив images → 2) розмітка в JS → 3) вставка в ul.gallery
// 4) делегування кліку на ul.gallery → 5) модальне вікно бібліотеки
// =====================================================================

// preview — маленька версія для картки, original — велика для модалки,
// description — для alt маленького зображення та підпису у модалці
const images = [
  {
    preview: 'images/preview/sunrise-lake.jpg',
    original: 'images/original/sunrise-lake.jpg',
    description: 'Світанок над гірським озером',
  },
  {
    preview: 'images/preview/alpine-peaks.jpg',
    original: 'images/original/alpine-peaks.jpg',
    description: 'Засніжені альпійські вершини',
  },
  {
    preview: 'images/preview/sunset-dunes.jpg',
    original: 'images/original/sunset-dunes.jpg',
    description: 'Захід сонця в пустелі',
  },
  {
    preview: 'images/preview/night-aurora.jpg',
    original: 'images/original/night-aurora.jpg',
    description: 'Північне сяйво над горами',
  },
  {
    preview: 'images/preview/misty-forest.jpg',
    original: 'images/original/misty-forest.jpg',
    description: 'Туманні пагорби на світанку',
  },
  {
    preview: 'images/preview/ocean-cliffs.jpg',
    original: 'images/original/ocean-cliffs.jpg',
    description: 'Гори над морською затокою',
  },
  {
    preview: 'images/preview/purple-dusk.jpg',
    original: 'images/original/purple-dusk.jpg',
    description: 'Фіолетові сутінки в долині',
  },
  {
    preview: 'images/preview/green-valley.jpg',
    original: 'images/original/green-valley.jpg',
    description: 'Зелена долина влітку',
  },
  {
    preview: 'images/preview/red-canyon.jpg',
    original: 'images/original/red-canyon.jpg',
    description: 'Червоний каньйон опівдні',
  },
];

const gallery = document.querySelector('.gallery');

// ---------- 1. Створення розмітки ----------
// посилання на велике зображення зберігаємо в href і в data-source
const markup = images
  .map(
    ({ preview, original, description }) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img
        class="gallery-image"
        src="${preview}"
        data-source="${original}"
        alt="${description}"
        width="360"
        height="240"
      />
    </a>
  </li>`
  )
  .join('');

// вся розмітка додається в DOM однією операцією
gallery.insertAdjacentHTML('beforeend', markup);

// ---------- 2. Делегування кліку на ul.gallery ----------
gallery.addEventListener('click', onGalleryClick);

function onGalleryClick(event) {
  event.preventDefault(); // інакше браузер відкриє/завантажить файл за посиланням

  // клік між елементами галереї (не по зображенню) — нічого не робимо
  if (event.target.nodeName !== 'IMG') return;

  const largeImageURL = event.target.dataset.source;
  console.log(largeImageURL);

  openModal(largeImageURL, event.target.alt);
}

// ---------- 3. Модальне вікно basicLightbox ----------
function openModal(src, description) {
  const instance = basicLightbox.create(
    `<figure class="lightbox">
       <img src="${src}" alt="${description}" width="1280" height="854">
       <figcaption>${description}</figcaption>
     </figure>`,
    {
      // закриття клавішею Escape: слухач додається лише на час показу вікна
      onShow: () => document.addEventListener('keydown', onEscape),
      onClose: () => document.removeEventListener('keydown', onEscape),
    }
  );

  function onEscape(event) {
    if (event.code === 'Escape') instance.close();
  }

  instance.show();
}
