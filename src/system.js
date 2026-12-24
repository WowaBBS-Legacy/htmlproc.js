 if (document.getElementById)
   ById=function(id){ return document.getElementById(id); };
 else
 if (document.all)
   ById=function(id){ return document.all[id]; };
 else
 if ((navigator.appname.indexOf("Netscape") != -1) && parseInt(navigator.appversion == 4))
   ById=function(id){ return document.layers[id]; };
 else
   ById=function(id){ return null; };

 PageSize=function () {
  this.sx = 0 ;
  this.sy = 0 ;
 };

 PageOffset=function () {
  this.x = 0 ;
  this.y = 0 ;
 };

 function system_init()
 {
  document_body=
    (document.compatMode && document.compatMode.toLowerCase() != "backcompat")
    ? document.documentElement : (document.body || null);

  var test='';
  if(window.innerWidth!=null)  test+='window.innerWidth, ';
  if(window.pageXOffset!=null) test+='window.pageXOffset, ';
  if(document.documentElement!=null) test+='document.documentElement, ';
  if(document.compatMode!=null) test+='document.compatMode='+document.compatMode+', ';
  if(document.body!=null) test+='document.body, ';
  if(document_body!=null)
   {
    test+='document_body, ';
    if(document_body.scrollLeft!=null)  test+='document_body.scrollLeft, ';
    if(document_body.clientWidth!=null) test+='document_body.clientWidth, ';
   }

  if(window.innerWidth!=null)
   PageSize=function () {
    this.sx = window.innerWidth  ;
    this.sy = window.innerHeight ;
   };
  else
  if(document_body&&(document_body.clientWidth!=null))
   {
    PageSize=function () {
     this.sx = document_body.clientWidth  ;
     this.sy = document_body.clientHeight ;
    };
   }

  ToInt = function(d_x, d_y)
  {
     return isNaN(d_y = parseInt(d_x))? 0 : d_y;
  };
  /*
  PageOffset=function () {
   this.x = window.pageXOffset?window.pageXOffset:(document_body?document_body.scrollLeft:0);
   this.y = window.pageYOffset?window.pageYOffset:(document_body?document_body.scrollTop :0);
  };
  */
  if(window.pageXOffset!=null)
   PageOffset=function () {
    this.x = window.pageXOffset ;
    this.y = window.pageYOffset ;
   };
  else
  if(document_body&&(document_body.scrollLeft!=null))
   PageOffset=function () {
    this.x = document_body.scrollLeft ;
    this.y = document_body.scrollTop  ;
   };

  function ProcMouseMove (event) { return CallProcEvent('MouseMove' ,this,event); }
  function ProcMouseDown (event) { return CallProcEvent('MouseDown' ,this,event); }
  function ProcMouseUp   (event) { return CallProcEvent('MouseUp'   ,this,event); }
  function ProcMouseOver (event) { return CallProcEvent('MouseOver' ,this,event); }
  function ProcMouseOut  (event) { return CallProcEvent('MouseOut'  ,this,event); }
  function ProcClick     (event) { return CallProcEvent('Click'     ,this,event); }
  function ProcDblClick  (event) { return CallProcEvent('DblClick'  ,this,event); }
  function ProcKeyDown   (event) { return CallProcEvent('KeyDown'   ,this,event); }
  function ProcKeyUp     (event) { return CallProcEvent('KeyUp'     ,this,event); }
  function ProcKeyPress  (event) { return CallProcEvent('KeyPress'  ,this,event); }
  function ProcChange    (event) { return CallProcEvent('Change'    ,this,event); }
  function ProcResize    (event) { return CallProcEvent('_Resize'   ,this,event); }
  function ProcSubmit    (event) { return CallProcEvent('Submit'    ,this,event); }
  function ProcLoad      (event) { return CallProcEvent('Load'      ,this,event); }

  var EventTimer100={
    target: null
  };

  function ProcTimer100  ()      { CallProcEvent('Timer100'  ,this,EventTimer100); setTimeout(ProcTimer100,100); document.onmousedown = ProcMouseDown ; }

  document.onmousemove = ProcMouseMove ;
  document.onmousedown = ProcMouseDown ;
  document.onmouseup   = ProcMouseUp   ;
  document.onmouseover = ProcMouseOver ;
  document.onmouseout  = ProcMouseOut  ;
  document.onclick     = ProcClick     ;
  document.ondblclick  = ProcDblClick  ;
  document.onkeydown   = ProcKeyDown   ;
  document.onkeyup     = ProcKeyUp     ;
  document.onkeypress  = ProcKeyPress  ;
  document.onchange    = ProcChange    ;
  document.onresize    = ProcResize    ;
  document.onload      = ProcLoad      ;
  // window???
  //document.onblur         = ProcBlur         ;
  //document.onfocus        = ProcFocus        ;
  //document.onscroll       = ProcScroll       ;
  //document.onerror        = ProcError        ;
  //document.onhelp         = ProcHelp         ;
  //document.onunload       = ProcUnLoad       ;
  //document.onbeforeunload = ProcBeforeUnLoad ;
  //document.onbeforeprint  = ProcBeforePrint  ;
  //document.onafterprint   = ProcAfterPrint   ;
  document.onsubmitproc    = ProcSubmit     ;
  ProcTimer100();
  //alert('ok');
 }

 ListOnLoad=new Array();

 function OnLoadManager()
 {
  system_init();
  //alert(document_body);
  var i;
  for(i=0;i<ListOnLoad.length;i++)
    ListOnLoad[i]();
 }

 function AddOnLoad(Cmd)
 {
  ListOnLoad.push(Cmd);
 }

 //window.onload = OnLoadManager ;
 //setTimeout(OnLoadManager,10);

 function _Class(parent, prop)
 {
  var clazz=
   function()
   {
    if(clazz.preparing)
     {
      clazz.preparing=null;
      //return delete(clazz.preparing);
      return;
     }
    if(clazz.constr)
     {
      this.constructor=clazz;
      clazz.constr.apply(this, arguments);
     }
   };
  clazz.prototype={};
  if(parent)
   {
    parent.preparing=true;
    clazz.prototype=new parent;
    clazz.prototype.constructor=parent;
    clazz.constr=parent;
   }
  if(prop)
   {
    var cname="constructor";
    for(var k in prop)
     {
      if(k!=cname)
        clazz.prototype[k] = prop[k];
     }
    if(prop[cname]&&(prop[cname]!=Object))
      clazz.constr=prop[cname];
   }
  clazz.prototype.inherited=function ()
   {
    return this.constructor.prototype;
   };
  return clazz;
 }

 function HashAppEnd(Hash,AppEnd)
 {
  for(var k in AppEnd)
    Hash[k] = AppEnd[k];
 }

 function HashAppEndE(Hash,AppEnd)
 {
  for(var k in AppEnd)
    if(!Hash[k])
      Hash[k] = AppEnd[k];
 }

 EventProcs={};

 function AddEventProc(EventName,Proc,Data)
 {
  EventName=EventName.toLowerCase();
  if(!EventProcs[EventName])
    EventProcs[EventName]=[];
  EventProcs[EventName].push({EventName:EventName, Proc:Proc, Data:Data });
 }

 function CallProcEvent(EventName,Th,Evt)
 {
  var EventName=EventName.toLowerCase();
  if(!EventProcs[EventName])
    return true;
  if(!Evt)
    Evt=window.event;
  //alert(Evt.target);
  var Element = (Evt.target) ? Evt.target : Evt.srcElement;
  var Lst=EventProcs[EventName];
  var i;
  for(i=0;i<Lst.length;i++)
   {
    var Item=Lst[i];
    Item.Elem  = Element   ;
    Item.EName = EventName ;
    Item.This  = Th        ;
    Item.Event = Evt       ;
    if(!Item.Proc(Item))
      return false;
   }
  return true;
 }

 function aElemCoord(obj)
 {
  var x=0,y=0,sx,sy;
  while(obj)
   {
    //x+=obj.offsetLeft -obj.scrollLeft ;
    //y+=obj.offsetTop  -obj.scrollTop  ;
    x+=obj.offsetLeft ; //if(sx=obj.scrollLeft ) x-= sx;
    y+=obj.offsetTop  ; //if(sy=obj.scrollTop  ) y-= sy;

    if(obj.style.borderTopWidth !='') x+=parseInt(obj.style.borderTopWidth );
    if(obj.style.borderLeftWidth!='') y+=parseInt(obj.style.borderLeftWidth);
    obj=obj.offsetParent;
   }
  return {x:x,y:y};
 }

 function ElemCoord(Elem)
 {
  var r={x:0,y:0};
  while(Elem)//&&Elem.tagName!='html')
   {
    r.x+=Elem.offsetLeft ;
    r.y+=Elem.offsetTop  ;
    //if(Elem.style)
    //  if(Elem.style.position=='absolute')
    //    break;
    Elem=Elem.offsetParent;
   }
  return r;
 }