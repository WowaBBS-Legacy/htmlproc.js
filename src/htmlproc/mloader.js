 AddOnLoad(
  function()
  {
   var e;
   while(e=document.getElementById('HtmlProc'))
    {
     e.id='';
     HtmlProc.ElemGetProc(e);
    }
  }
 );