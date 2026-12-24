
 function Elem_Attributes_Exists(Elem,Name)
 {
  if(Elem.attributes)
   {
    if(Elem.attributes.getNamedItem)
     {
      var res=Elem.attributes.getNamedItem(Name);
      if(res)
        return true;
      return false;
     }
    var res=Elem.attributes[Name];
    if(res)
      return true;
   }
  if(Elem[Name]!=null)
    return true;
  return false;
 }

 function Elem_Attributes_GetValue(Elem,Name)
 {
  if(Elem.attributes)
   {
    if(Elem.attributes.getNamedItem)
     {
      var res=Elem.attributes.getNamedItem(Name);
      if(res)
        return res.nodeValue;
      return null;
     }
    var res=Elem.attributes[Name];
    if(res)
      return res;
   }
  if(Elem[Name])
    return Elem[Name];
  return null;
 }
