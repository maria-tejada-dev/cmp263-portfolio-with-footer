const toggle=document.querySelector('#toggle'), nav=document.querySelector('#nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
const today=new Date();document.querySelector('#date').min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
document.querySelector('#booking').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#status').textContent='Thank you! Your demo reservation request was completed locally. No booking was sent.';});
