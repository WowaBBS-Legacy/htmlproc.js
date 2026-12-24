 function Elem_Class_Get(Elem)
 {
  var c=new T_Html_Class(Elem.className);
 }

 function Elem_Class_Put(Elem,Class)
 {
  Elem.className=Class.toStr();
 }

 function Elem_Class_Modify(Elem,Dels,Adds)
 {
  var ocl=Elem.className;
  var c=new T_Html_Class(ocl);
  var r=new Array();
  if(Dels)
    for(i=0;i<Dels.length;i++)
      if(c.Del(Dels[i]))
        r.push(Dels[i]);
  if(Adds)
    for(i=0;i<Adds.length;i++)
      c.Add(Adds[i]);
  var cl=c.toStr();
  if(cl!=ocl)
   {
    Elem.className=cl;
    //alert(
    //  'node: '+Elem.nodeName +'\n'+
    //  'ocl: '+ocl            +'\n'+
    //  'ncl: '+cl             +'\n'+
    //  'del: '+Dels.join(' ') +'\n'+
    //  'add: '+Adds.join(' ') +'\n'+
    //  'res: '+r.join(' ')
    //  );
   }
  return r;
 }

 function Elem_Class_Exists(Elem,Name)
 {
  var c=new T_Html_Class(Elem.className);
  return c.Exists(Name);
 }