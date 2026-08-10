(function(){
  document.addEventListener('DOMContentLoaded',function(){
    var toggle=document.querySelector('.nav-toggle'), nav=document.querySelector('.main-nav'), backdrop=document.querySelector('.nav-backdrop');
    if(!toggle||!nav)return;
    nav.id='primary-navigation';
    function setOpen(open){document.body.classList.toggle('nav-open',open);toggle.setAttribute('aria-expanded',open?'true':'false');toggle.setAttribute('aria-label',open?'Close menu':'Open menu');}
    toggle.addEventListener('click',function(){setOpen(!document.body.classList.contains('nav-open'));});
    if(backdrop)backdrop.addEventListener('click',function(){setOpen(false);});
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
    window.addEventListener('resize',function(){if(window.innerWidth>900)setOpen(false);});
  });
})();