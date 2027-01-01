const rating = document.querySelector('#rating');
const projects = document.querySelector('#projects');
const feedback = document.querySelector('[role="status"]');

function updateFeedback() {
  document.querySelector('output[for="rating"]').value = rating.value + ' / 5';
  document.querySelector('output[for="projects"]').value = projects.value;
  if (rating.valueAsNumber >= 4 && projects.valueAsNumber >= 3) {
    feedback.textContent = 'Good preparation. Try explaining a design decision from one of your projects.';
  } else if (rating.valueAsNumber >= 3 && projects.valueAsNumber >= 1) {
    feedback.textContent = 'You’re making progress. Try a project with a new JavaScript feature.';
  } else {
    feedback.textContent = 'Start small. Build a form that checks its inputs before submitting.';
  }
}

document.querySelector('form').addEventListener('input', updateFeedback);
updateFeedback();

const filters = document.querySelectorAll('.dashboard button');
const tasks = document.querySelectorAll('.dashboard li');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const button of filters) button.setAttribute('aria-pressed', button === filter);
    for (const task of tasks) {
      const state = task.classList.contains('done') ? 'Done' : 'Open';
      task.hidden = filter.textContent !== 'All' && filter.textContent !== state;
    }
  });
}
