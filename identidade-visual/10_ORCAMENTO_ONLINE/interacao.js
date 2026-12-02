const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('#indice');
function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('span').textContent='+';}
menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.querySelector('span').textContent=open?'−':'+';});
menu.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('click',event=>{if(!event.target.closest('.topbar'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});
const reviewButton=document.querySelector('#review-button');
const review=document.querySelector('#review');
reviewButton.setAttribute('aria-expanded','false');reviewButton.setAttribute('aria-controls','review');
reviewButton.addEventListener('click',()=>{const open=review.hidden;review.hidden=!open;reviewButton.setAttribute('aria-expanded',String(open));reviewButton.textContent=open?'Fechar pontos para a conversa':'Preparar pontos para a conversa';if(open)review.querySelector('input').focus({preventScroll:true});});
document.querySelector('#copy-button').addEventListener('click',async()=>{
  const selected=[...review.querySelectorAll('input:checked')].map(input=>input.value);
  const status=document.querySelector('#copy-status');const fallback=document.querySelector('#copy-fallback');fallback.hidden=true;
  if(!selected.length){status.textContent='Selecione pelo menos um ponto para a conversa.';return;}
  const text='Pontos para conversar sobre a proposta EX-001:\n'+selected.map(item=>'• '+item).join('\n');
  try{await navigator.clipboard.writeText(text);status.textContent='Pontos copiados. Você pode colar na sua mensagem.';}catch{fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select();status.textContent='Copie o texto selecionado abaixo.';}
});
