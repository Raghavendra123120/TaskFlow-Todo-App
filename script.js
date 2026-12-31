'use strict';
const STORAGE_KEY='taskflow.tasks.v1';
let tasks=loadTasks();
const taskForm=document.querySelector('#task-form');
const taskInput=document.querySelector('#task-input');
const taskList=document.querySelector('#task-list');
const emptyState=document.querySelector('#empty-state');
const taskCount=document.querySelector('#task-count');
const remainingCount=document.querySelector('#remaining-count');
const clearCompletedButton=document.querySelector('#clear-completed');

function loadTasks(){try{const saved=localStorage.getItem(STORAGE_KEY);if(saved===null)return[];const parsed=JSON.parse(saved);if(!Array.isArray(parsed))return[];return parsed.filter(task=>task&&typeof task.id==='string'&&typeof task.text==='string'&&typeof task.completed==='boolean')}catch(error){console.warn('Could not load tasks:',error);return[]}}
function saveTasks(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks))}catch(error){console.warn('Could not save tasks:',error)}}
function renderTasks(){taskList.replaceChildren();tasks.forEach(task=>{
 const item=document.createElement('li');item.className=`task-item${task.completed?' completed':''}`;
 const label=document.createElement('label');const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=task.completed;checkbox.setAttribute('aria-label',`Mark task as ${task.completed?'not completed':'completed'}`);
 const text=document.createElement('span');text.className='task-text';text.textContent=task.text;label.append(checkbox,text);
 const deleteButton=document.createElement('button');deleteButton.type='button';deleteButton.className='delete-button';deleteButton.textContent='×';deleteButton.setAttribute('aria-label',`Delete task: ${task.text}`);
 checkbox.addEventListener('change',()=>{task.completed=checkbox.checked;saveTasks();renderTasks()});
 deleteButton.addEventListener('click',()=>{tasks=tasks.filter(current=>current.id!==task.id);saveTasks();renderTasks()});
 item.append(label,deleteButton);taskList.append(item)});
 const total=tasks.length,remaining=tasks.filter(task=>!task.completed).length;
 taskCount.textContent=`${total} ${total===1?'task':'tasks'}`;remainingCount.textContent=`${remaining} left to do`;
 emptyState.hidden=total!==0;taskList.hidden=total===0;clearCompletedButton.disabled=!tasks.some(task=>task.completed);clearCompletedButton.style.opacity=clearCompletedButton.disabled?'.45':'1'}
taskForm.addEventListener('submit',event=>{event.preventDefault();const text=taskInput.value.trim();if(!text){taskInput.focus();return}
 tasks.push({id:`${Date.now()}-${Math.random().toString(16).slice(2)}`,text,completed:false});saveTasks();renderTasks();taskForm.reset();taskInput.focus()});
clearCompletedButton.addEventListener('click',()=>{tasks=tasks.filter(task=>!task.completed);saveTasks();renderTasks()});
renderTasks();
