'use strict';
const form = document.querySelector('#demo-form');
const category = form.elements.namedItem('category');
const result = document.querySelector('#receipt');
const rows = document.querySelector('#receipt-rows');
const status = document.querySelector('#status');
const filters = [...document.querySelectorAll('[data-filter]')];
const options = [...document.querySelectorAll('[data-category]')];

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const other of filters) other.setAttribute('aria-pressed', String(other === filter));
    for (const option of options) {
      option.hidden = Boolean(filter.dataset.filter) && filter.dataset.filter !== option.dataset.category;
    }
  });
}

for (const button of document.querySelectorAll('[data-pick]')) {
  button.addEventListener('click', () => {
    category.value = button.dataset.pick;
    category.focus();
    category.scrollIntoView({block:'center'});
  });
}

const dates = new Intl.DateTimeFormat('ru', {day:'numeric', month:'long', year:'numeric'});
const today = new Date();
const localDate = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map(part => String(part).padStart(2,'0')).join('-');
for (const input of form.querySelectorAll('input[type=date]')) input.min = localDate;

form.addEventListener('submit', event => {
  event.preventDefault();
  rows.replaceChildren();
  for (const field of form.querySelectorAll('[data-label]')) {
    const raw = field.type === 'file' ? field.files[0]?.name : field.value.trim();
    if (!raw) continue;
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = field.dataset.label;
    value.textContent = field.type === 'date' ? dates.format(new Date(raw + 'T12:00:00')) : raw;
    row.append(term,value);
    rows.append(row);
  }
  result.hidden = false;
  status.textContent = 'Пример заявки сформирован';
  result.focus();
});
form.querySelector('[type=submit]').disabled = false;
