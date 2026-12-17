// =====================================================================
// ЛР №7, завдання 2. Форма зворотного зв'язку + Web Storage API
// Значення полів зберігаються в localStorage під ключем
// "feedback-form-state" під час введення і відновлюються після оновлення.
// =====================================================================
const STORAGE_KEY = 'feedback-form-state';

// об'єкт оголошено поза функціями, початкові значення — порожні рядки
let formData = { email: '', message: '' };

const form = document.querySelector('.feedback-form');

// ---------- 1. Відновлення даних при завантаженні сторінки ----------
populateForm();

function populateForm() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return; // даних немає — поля лишаються порожніми

  try {
    const parsed = JSON.parse(saved);
    // беремо лише відомі поля; ?? '' — щоб у полях не з'явився undefined
    formData = {
      email: parsed.email ?? '',
      message: parsed.message ?? '',
    };
    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY); // пошкоджений JSON — очищуємо
  }
}

// ---------- 2. Делегування: одна подія input на всю форму ----------
form.addEventListener('input', event => {
  const { name, value } = event.target; // поле, у якому друкують
  if (!(name in formData)) return;

  formData[name] = value.trim(); // без пробілів по краях
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

// ---------- 3. Відправлення форми ----------
form.addEventListener('submit', event => {
  event.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  // очищення сховища, об'єкта formData і полів форми
  localStorage.removeItem(STORAGE_KEY);
  formData = { email: '', message: '' };
  form.reset();
});
