const form=document.querySelector('form');
form.addEventListener('input',()=>{
const [n,t,c]=[...form.querySelectorAll('input')].map(e=>e.value.trim().replace(/[\/:\\]/g,'-'));
form.querySelector('output').textContent=/^[0-9]+[A-Za-z]?$/.test(n)&&t?(c?[n,t,c].join('-'):[n,t].join(' '))+'.mp3':'—';
});