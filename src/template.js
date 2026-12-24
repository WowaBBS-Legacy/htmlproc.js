
AddOnLoad(
  function()
  {
   var e;
   while(e=document.getElementById('template'))
    {
     e.id='';
     e.innerHTML='Ok';
     //alert('ok');
     //setTimeOut(Template_Process,1000);
    }
  }
);