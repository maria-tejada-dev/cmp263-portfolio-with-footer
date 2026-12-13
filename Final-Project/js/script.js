const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
const mobile=window.matchMedia('(max-width: 800px)');
function sync(){nav.hidden=mobile.matches;menu.setAttribute('aria-expanded',String(!nav.hidden));}
sync();mobile.addEventListener('change',sync);
menu.addEventListener('click',()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden));});
const form=document.querySelector('#booking');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const val=id=>document.getElementById(id).value;const body=['Name: '+val('name'),'Email: '+val('email'),'Service: '+val('service'),'Date: '+val('date'),'Notes: '+val('message')].join('\n');document.querySelector('#status').textContent='Your email draft is ready. Add the intended recipient before sending.';window.location.href='mailto:?subject='+encodeURIComponent('Cranberry Kiss appointment request')+'&body='+encodeURIComponent(body);});}
