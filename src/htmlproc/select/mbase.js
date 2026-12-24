 function Create_InlineBlock1(Parent)
 {
  var Before=arguments[1]?arguments[1]:false;
  var Attr=arguments[2]?arguments[2]:{};
  var TableElem = document.createElement('TABLE');
  TableElem.className='InlineBlock';
  //TableElem.border=0;
  //TableElem.cellspacing=0;
  //TableElem.cellpadding=0;
  TableElem.setAttribute('border',0);
  TableElem.setAttribute('cellspacing',0);
  TableElem.setAttribute('cellpadding',0);
  if(Before)
    TableElem = Parent.insertBefore(TableElem, Before);
  else
    TableElem = Parent.appendChild(TableElem);
  var TblRow=TableElem.insertRow(0);
  var TblCol=TblRow.insertCell(0);
  if(Attr.nosubdiv)
    return [TableElem,TblCol];
  var DivElem=TblCol.appendChild(document.createElement('DIV'));
  return [TableElem,DivElem];
 }

 function Create_InlineBlock(Parent)
 {
  var Before=arguments[1]?arguments[1]:false;
  var Attr=arguments[2]?arguments[2]:{};

  var tmpDiv=document.createElement('DIV');
  //tmpDiv=Parent.appendChild(tmpDiv);
  tmpDiv.innerHTML=
    '<table class="InlineBlock" border="0" cellspacing="0" cellpadding="0">'+
    '</table>'; //<tr><td></td></tr>
  var TableElem = tmpDiv.firstChild;
  TableElem=TableElem.cloneNode(true);
  //Parent.removeChild(tmpDiv);


  if(Before)
    TableElem = Parent.insertBefore(TableElem, Before);
  else
    TableElem = Parent.appendChild(TableElem);
  var TblRow=TableElem.insertRow(0);
  var TblCol=TblRow.insertCell(0);
  if(Attr.nosubdiv)
    return [TableElem,TblCol];
  var DivElem=TblCol.appendChild(document.createElement('DIV'));
  return [TableElem,DivElem];
 }

 function Create_Select(Parent,Before)
 {
  // Создаём Select
  var BS=Create_InlineBlock(Parent,Before,{subdiv:true});
  BS[1].className='Select';

  // Создаём Select_Value
  var BV=Create_InlineBlock(BS[1]);

  // Создаём кнопку
  var Btn=document.createElement('INPUT');
  Btn.type='button';
  Btn.value='';
  Btn.className='prSelButton Button';
  Btn=BS[1].appendChild(Btn);

  return {
    Base   : BS[0],
    Select : BS[1],
    BValue : BV[0],
    Value  : BV[1],
    Button : Btn
  };
 }

 function Create_SelectList(Elem,ATo)
 {
  var RElem;
  while(Elem)
   {
    if(Elem.nodeName=='OPTION')
     {
      RElem = document.createElement('DIV');
      RElem = ATo.appendChild(RElem);
      RElem.className='prSelOption';
      RElem.innerHTML=Elem.innerHTML;
     }
    if(Elem.nodeName=='OPTGROUP')
     {
      RElem = document.createElement('DIV');
      RElem = ATo.appendChild(RElem);
      RElem.className = 'prSelGroupLabel';
      RElem.innerHTML = Elem.label;

      RElem = document.createElement('DIV');
      RElem = ATo.appendChild(RElem);
      RElem.className = 'prSelGroup';
      Create_SelectList(Elem.firstChild,RElem);
     }
    Elem=Elem.nextSibling;
   }
 }
