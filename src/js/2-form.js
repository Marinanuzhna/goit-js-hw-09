const feedbackForm = document.querySelector('.feedback-form');
const form_key = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

let formData = JSON.parse(localStorage.getItem(form_key)) || {};
if (formData) {
  formState.email = formData.email || '';
  formState.message = formData.message || '';

  feedbackForm.elements.email.value = formData.email || '';
  feedbackForm.elements.message.value = formData.message || '';
}

feedbackForm.addEventListener('input', event => {
  formState[event.target.name] = event.target.value.trim();
  localStorage.setItem(form_key, JSON.stringify(formState));
});

feedbackForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(form_key);
  feedbackForm.reset();
  formState.email = '';
  formState.message = '';
});
