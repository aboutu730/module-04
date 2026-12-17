const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const status = document.getElementById('status');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const taskText = input.value;
    if (!taskText.trim()) return;

    // Create a list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', 'Delete: ' + taskText);

    deleteBtn.addEventListener('click', function() {
        li.remove();
        status.textContent = taskText + ' deleted.';
    });

    // Toggle done state
    li.addEventListener('click', function() {
        li.classList.toggle('done');
        const state = li.classList.contains('done') ? 'done' : 'active';
        status.textContent = taskText + ' marked ' + state + '.';
    });

    li.append(deleteBtn);
    list.append(li);

    status.textContent = taskText + ' added.';
    input.value = '';
    input.focus();
});