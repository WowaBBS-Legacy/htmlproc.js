
  function _GetAllScrits(elem)
  {
   var res='';
   while(elem)
    {
     if(elem.tagName=='SCRIPT')
       res+=elem.text+'\r\n';
       //res+=elem.innerHTML+'\r\n';
     res+=_GetAllScrits(elem.firstChild);
     elem=elem.nextSibling;
    }
   return res;
  }

  function GetAllScrits(elem)
  {
   var res='';
   if(elem.tagName=='SCRIPT')
     res+=elem.text+'\r\n';
     //res+=elem.innerHTML+'\r\n';
   res+=_GetAllScrits(elem.firstChild);
   return res;
  }
  function RemoveAllChild(elem)
  {
   //if(elem.hasChildNodes())
   //while(elem.firstChild)
   while(elem.hasChildNodes())
    {
     RemoveAllChild(elem.firstChild);
     elem.removeChild(elem.firstChild);
    }
  }

