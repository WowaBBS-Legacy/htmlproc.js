 AddOnLoad(
   function()
   {
    if(!document.getElementsByTagName)
      return;
    var List=document.getElementsByTagName('SELECT');
    for(i=0;i<List.length;i++)
      new T_HtmlProc_Select_Base({Elem:List[i]});
   }
 );