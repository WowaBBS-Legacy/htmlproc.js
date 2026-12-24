 cp_Count=0;
 testtesttest='';

 LastDebElem=0;

 function DebugElemInfo(Elem)
 {
  var Str='';
  Str+='<table>';
  Str+='<tr>';
  Str+='<td>Name</td>';
  Str+='<td>ox</td>';
  Str+='<td>oy</td>';
  Str+='<td>w</td>';
  Str+='<td>h</td>';
  Str+='</tr>';
  var e=Elem;
  while(e)
   {
    Str+='<tr>';
    Str+='<td>'+e.nodeName   +'</td>';
    Str+='<td>'+(0+e.offsetLeft   ) +'</td>';
    Str+='<td>'+(0+e.offsetTop    ) +'</td>';
    Str+='<td>'+(0+e.offsetWidth  ) +'</td>';
    Str+='<td>'+(0+e.offsetHeight ) +'</td>';
    if(e.offsetParent)
      Str+='<td>'+e.offsetParent.nodeName+'</td>';
    else
      Str+='<td>&nbsp;</td>';
    Str+='</tr>';
    e=e.parentNode;
   }
  Str+='</table>';
  document.getElementById('Debug_Elem_Info').innerHTML=Str;
 }

 function OnDebugProc(Data)
 {
  if(!document.getElementById('Debug_Win'))
    return;
  var elm = Data.Elem;
  //if(!elm)
  //  return true;
  var res='';
  var e=elm;
  if(Data.Event.shiftKey)
    DebugElemInfo(LastDebElem);
  if(Data.EName=='mousemove')
    LastDebElem=elm;
  while(e)
   {
    var proc=Elem_Attributes_GetValue(e,'proc');
    if(proc)
      res=proc+res;
    if(e.tagName)
      res='&lt;'+e.tagName.toLowerCase()+'&gt;'+res;
    else
    if(e.nodeName)
      res=e.nodeName.toLowerCase()+res;
    e=e.parentNode;
   }
  res=res+'/'+Data.EName;
  if(testtesttest!=res)
   {
    testtesttest=res;
    res=''+(cp_Count++)+' '+res;
    document.getElementById('Debug_EType6').innerHTML=document.getElementById('Debug_EType5').innerHTML;
    document.getElementById('Debug_EType5').innerHTML=document.getElementById('Debug_EType4').innerHTML;
    document.getElementById('Debug_EType4').innerHTML=document.getElementById('Debug_EType3').innerHTML;
    document.getElementById('Debug_EType3').innerHTML=document.getElementById('Debug_EType2').innerHTML;
    document.getElementById('Debug_EType2').innerHTML=document.getElementById('Debug_EType1').innerHTML;
    document.getElementById('Debug_EType1').innerHTML=document.getElementById('Debug_EType' ).innerHTML;
    document.getElementById('Debug_EType' ).innerHTML=res;
   }

  //document.getElementsByNames
  //res='';
  //for (var key in Data.Event)
  //  res=res+key+'<br>';
  //document.getElementById('Debug_Event').innerHTML=res;
  document.getElementById('Debug_Perem').innerHTML=
    'client (' + Data.Event.clientX   +',' + Data.Event.clientY   +')<br>'+
    'screen (' + Data.Event.screenX   +',' + Data.Event.screenY   +')<br>'+
    'offset (' + Data.Event.offsetX   +',' + Data.Event.offsetY   +')<br>'+
    'coord  (' + Data.Event.x         +',' + Data.Event.y         +')<br>'+
    'button  ' + Data.Event.button    +'<br>'+
    'keyCode ' + Data.Event.keyCode   +'<br>'+
    'Key     ' + (Data.Event.altKey  ?'Alt '   :'')+
                 (Data.Event.ctrlKey ?'Ctrl '  :'')+
                 (Data.Event.shiftKey?'Shift ' :'')+'<br>'+
    ''
  ;
  var po=new PageOffset();
  var ps=new PageSize();

  document.getElementById('Debug_Screen').innerHTML=
    'size   (' + ps.sx +','+ ps.sy +')<br>'+
    'offset (' + po.x  +','+ po.y  +')<br>'+
    ''
  ;

  if(elm)
   {
    var crd=ElemCoord(elm);
    document.getElementById('Debug_Element').innerHTML=
      'offset (' + elm.offsetLeft  +','+ elm.offsetTop  +')<br>'+
      'offset (' + crd.x  +','+ crd.y  +')<br>'+
      'size   (' + elm.offsetWidth +','+ elm.offsetHeight  +')<br>'+
      ''
    ;
   }
  return true;
 }

 AddEventProc('MouseMove' ,OnDebugProc);
 AddEventProc('MouseDown' ,OnDebugProc);
 AddEventProc('MouseUp'   ,OnDebugProc);
 //AddEventProc('MouseOver' ,OnDebugProc);
 //AddEventProc('MouseOut'  ,OnDebugProc);
 //AddEventProc('Click'     ,OnDebugProc);
 //AddEventProc('DblClick'  ,OnDebugProc);
 AddEventProc('KeyDown'   ,OnDebugProc);
 //AddEventProc('KeyUp'     ,OnDebugProc);
 AddEventProc('KeyPress'  ,OnDebugProc);
 AddEventProc('Change'    ,OnDebugProc);
 AddEventProc('Resize'    ,OnDebugProc);
 //AddEventProc('Timer100'  ,OnDebugProc);
