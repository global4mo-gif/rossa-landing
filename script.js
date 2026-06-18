const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

let seconds=3600;const timer=document.querySelector('#timer');function updateTimer(){const m=Math.floor(seconds/60);const s=seconds%60;timer.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;if(seconds>0)seconds--}updateTimer();setInterval(updateTimer,1000);

const phone=document.querySelector('input[name="phone"]');phone?.addEventListener('input',event=>{let d=event.target.value.replace(/\D/g,'').replace(/^8/,'7').slice(0,11);if(!d){event.target.value='';return}let v='+7';if(d.length>1)v+=` (${d.slice(1,4)}`;if(d.length>=4)v+=')';if(d.length>4)v+=` ${d.slice(4,7)}`;if(d.length>7)v+=`-${d.slice(7,9)}`;if(d.length>9)v+=`-${d.slice(9,11)}`;event.target.value=v});

const form=document.querySelector('#booking-form');form?.addEventListener('submit',event=>{event.preventDefault();form.querySelector('.success').hidden=false;document.querySelector('#spots').textContent='18'});
