(function(){
  var imgs=[].slice.call(document.querySelectorAll('section.first img'));
  if(!imgs.length)return;
  var box=document.createElement('div');box.className='zoom';box.setAttribute('role','dialog');box.setAttribute('aria-label','Image viewer');
  box.innerHTML='<button class="zx" aria-label="Close">&times;</button><button class="zp" aria-label="Previous">&#8249;</button><figure><img alt=""><figcaption></figcaption></figure><button class="zn" aria-label="Next">&#8250;</button>';
  document.body.appendChild(box);
  var big=box.querySelector('img'),cap=box.querySelector('figcaption'),i=0;
  function show(n){i=(n+imgs.length)%imgs.length;var s=imgs[i];big.src=s.getAttribute('data-full')||s.src;big.alt=s.alt;var fc=s.closest('figure');cap.textContent=fc&&fc.querySelector('figcaption')?fc.querySelector('figcaption').textContent:'';box.classList.toggle('one',imgs.length<2)}
  function open(n){show(n);box.classList.add('on');document.body.style.overflow='hidden';box.querySelector('.zx').focus()}
  function close(){box.classList.remove('on');document.body.style.overflow='';imgs[i].focus()}
  imgs.forEach(function(im,n){im.tabIndex=0;im.addEventListener('click',function(){open(n)});im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(n)}})});
  box.addEventListener('click',function(e){if(e.target===box||e.target.tagName==='FIGURE')close()});
  box.querySelector('.zx').addEventListener('click',close);
  box.querySelector('.zp').addEventListener('click',function(){show(i-1)});
  box.querySelector('.zn').addEventListener('click',function(){show(i+1)});
  document.addEventListener('keydown',function(e){if(!box.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
