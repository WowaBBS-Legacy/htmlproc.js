 HtmlProc={};

 HtmlProc.ElemGetProc=
  function (e)
  {
   if(e.nodeType!=1)
     return false;
   if(e.IsEnded)
     return e.Proc;
   //alert(e);
   e.IsEnded=true;
   if(e.nodeName=='FORM')
     if(!e.onsubmit)
       e.onsubmit=document.onsubmitproc;
   if(!e.className)
     return false;
   var c=new T_Html_Class(e.className);
   for(var cn in c.list)
    {
     cn=cn.toLowerCase();
     if(cn.substr(0,2)=='pr')
      {
       var proc=cn.substr(2);
       if(CmdProcs[proc])
        {
         new CmdProcs[proc]({Elem:e});
         return e.Proc;
        }
      }
    }
   return false;
  };

 HtmlProc.ScanAll=
  function(Elem,Fld)
  {
   var res=new Array();
   var e=Elem;
   while(e)
    {
     var n=e[Fld];
     var Proc=HtmlProc.ElemGetProc(e);
     if(Proc)
       res.push(Proc);
     e=n;
    }
   return res;
  };

 HtmlProc.MakeAll=
  function(Elem)
  {
   var res=new Array();
   var e=Elem;
   while(e)
    {
     var n=e.nextSibling;
     var Proc=HtmlProc.ElemGetProc(e);
     if(!Proc)
       HtmlProc.MakeAll(e.firstChild);
     e=n;
    }
   return res;
  };

 HtmlProc.Search=
  function(Elem,Fld,typeName)
  {
   //alert(typeName+' '+Fld+' '+Elem);
   var e=Elem;
   while(e)
    {
     var n=e[Fld];
     var Proc=HtmlProc.ElemGetProc(e);
     if(Proc)
       if(Proc.ValidOfType(typeName))
         return Proc;
     e=n;
    }
   return false;
  };

 CmdProcs={};
 OldProcsMM=new Array();

 function OnElemProc(Data)
 {
  var elm = Data.Elem;
  if(!elm)
    return true;
  var result=true;
  var procs=HtmlProc.ScanAll(elm,'parentNode');
  if(Data.EName=='mousemove')
   {
    for(var i=0;i<procs.length;i++)
      if(!procs[i].IsMouseMove)
        procs[i].IsMouseMove=2;
      else
        procs[i].IsMouseMove=1;

    for(var i=0;i<OldProcsMM.length;i++)
      if(OldProcsMM[i].IsMouseMove==3)
        if(OldProcsMM[i]['onmouseout'])
         {
          OldProcsMM[i]['onmouseout'](Data);
          OldProcsMM[i].IsMouseMove=0;
         }

    for(var i=0;i<procs.length;i++)
      if(procs[i].IsMouseMove==2)
        if(procs[i]['onmouseover'])
          procs[i]['onmouseover'](Data);
    for(var i=0;i<procs.length;i++)
      procs[i].IsMouseMove=3;
    OldProcsMM=procs;
   }
  for(var i=0;i<procs.length;i++)
    if(procs[i]['on'+Data.EName])
      if(procs[i]['on'+Data.EName](Data)==false)
        result=false;
  //if(!result)
  //  alert('a');
  return result;
 }


 AddEventProc('MouseMove' ,OnElemProc);
 AddEventProc('MouseDown' ,OnElemProc);
 AddEventProc('MouseUp'   ,OnElemProc);
 //AddEventProc('MouseOver' ,OnElemProc);
 //AddEventProc('MouseOut'  ,OnElemProc);
 AddEventProc('Click'     ,OnElemProc);
 AddEventProc('DblClick'  ,OnElemProc);
 AddEventProc('KeyDown'   ,OnElemProc);
 AddEventProc('KeyUp'     ,OnElemProc);
 AddEventProc('KeyPress'  ,OnElemProc);
 AddEventProc('Change'    ,OnElemProc);
 AddEventProc('Resize'    ,OnElemProc);
 AddEventProc('Submit'    ,OnElemProc);
