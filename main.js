const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');


// ДОБАВЛЕНИЕ ЗАДАЧИ
function addTask() {

    let text = taskInput.value.trim();

    if(text === ''){
        alert('Create a new todo...');
        return;
    }

    // создаём li
    const li = document.createElement('li');

    // checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // текст задачи
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.className = 'delete-btn';


    // ОТМЕТКА ВЫПОЛНЕНО
    checkbox.addEventListener('change', () => {

        if(checkbox.checked){
            span.classList.add('completed');
        }else{
            span.classList.remove('completed');
        }

    });


    // УДАЛЕНИЕ
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });


    // РЕДАКТИРОВАНИЕ
    span.addEventListener('dblclick', () => {

        const oldText = span.textContent;

        const input = document.createElement('input');
        input.type = 'text';
        input.value = oldText;
        input.className = 'edit-input';

        li.replaceChild(input, span);

        input.focus();

        // Enter сохранить
        input.addEventListener('keydown', (e) => {

            if(e.key === 'Enter'){

                span.textContent = input.value.trim() || oldText;

                li.replaceChild(span, input);
            }

            // Esc отменить
            if(e.key === 'Escape'){
                li.replaceChild(span, input);
            }

        });

    });


    // добавляем элементы
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // очистка input
    taskInput.value = '';
}


// КНОПКА ДОБАВИТЬ
addBtn.addEventListener('click', addTask);


// ENTER ДЛЯ ДОБАВЛЕНИЯ
taskInput.addEventListener('keydown', (e) => {

    if(e.key === 'Enter'){
        addTask();
    }

});