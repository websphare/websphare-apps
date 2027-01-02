document.addEventListener('DOMContentLoaded',()=>{
  const year=document.querySelectorAll('[data-year]');
  year.forEach(el=>el.textContent=new Date().getFullYear());
  const form=document.querySelector('[data-mail-form]');
  if(form){form.addEventListener('submit',e=>{
    e.preventDefault();
    const d=new FormData(form);
    const subject=encodeURIComponent('PoultryPro Support: '+(d.get('subject')||'Website enquiry'));
    const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('message'));
    window.location.href='mailto:websphareindia@gmail.com?subject='+subject+'&body='+body;
  });}
});
