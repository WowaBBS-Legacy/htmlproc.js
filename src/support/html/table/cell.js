 function GetCellOfElem(Elem)
 {
  if(Elem.nodeName!='TD')
    while(Elem=Elem.parentNode)
      if(Elem.nodeName=='TD')
        break;
  var r={x:Elem.cellIndex,y:Elem.parentNode.rowIndex};
  if((r.x!=null)&&(r.y!=null))
    return r;
  // Дело в том, что в опере начиная с 8 версии может не работать предыдущее!
  var r={x:0,y:0};
  //alert('GetCellOfElem');
  var e=Elem;
  while(e=e.previousSibling)
    if(e.nodeName=='TD')
      r.x++;
  var e=Elem.parentNode;
  while(e=e.previousSibling)
    if(e.nodeName=='TR')
      r.y++;
  return r;
 }