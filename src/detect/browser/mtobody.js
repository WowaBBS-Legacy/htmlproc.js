AddOnLoad(
  function()
  {
   var d=new DetectProc();
   //var d=Detect;
   var e=new T_Html_Elem(document_body);
   var rd=new Array();
   var ra=new Array();
   var rp={};

   rp.ns   = 'ns'   ;
   rp.ns4  = 'ns4'  ;
   rp.ns6  = 'ns6'  ;
   rp.ie   = 'ie'   ;
   rp.ie3  = 'ie3'  ;
   rp.ie4  = 'ie4'  ;
   rp.ie5  = 'ie5'  ;
   rp.ie55 = 'ie55' ;
   rp.ie6  = 'ie6'  ;
   rp.op   = 'op'   ;
   rp.op6  = 'op6'  ;
   rp.op7  = 'op7'  ;

   for(var i in rp)
     if(d[i])
       ra.push(rp[i]);
     else
       rd.push(rp[i]);

   //alert(r.join(' '));
   e.Class_Modify(rd,ra);
  }
);