 T_HtmlProc_Base_Index=0;
 T_HtmlProc_Base=
  _Class(T_Html_Elem,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params.Elem);

      // Элемент на который действует
      //this.Elem        = Params.Elem ;
      // Признак того, что над элементом мышка
      this.IsMouseMove = false ;
      this.Index=T_HtmlProc_Base_Index++;
      this.Elem.IsEnded=true;
      if(this.Elem.Proc)
        alert('Error: Replace '+this.Elem.Proc.Index+' on '+this.Index);
      this.Elem.Proc=this;
      this.valid={base:true};
     },

    AssignElem:
     function(Elem)
     {
      this.Elem=Elem;
      this.Elem.IsEnded=true;
      if(this.Elem.Proc)
        alert('Error: Replace '+this.Elem.Proc.Index+' on '+this.Index);
      this.Elem.Proc=this;
     },

    ValidOfType:
     function(typeName)
     {
      return this.valid[typeName];
     },

    MoveElemTo:
     function(ATo)
     {
      var Elem=this.Elem;
      var PElem=Elem.parentNode;
      var ElemClone=Elem.cloneNode(true);
      PElem.removeChild(Elem);
      if(ElemClone.nodeName.toLowerCase()=='table')
       {
        var Elem = ATo.appendChild(document.createElement("DIV"));
        //Elem.style.width=1;
        //ElemClone.height='100%';
        //ElemClone.width='100%';
        var e=Elem.appendChild(ElemClone);
        this._SubWin=e;
        var Detect=new DetectProc();
        var r={};
        Elem_Class_Modify(Elem,[],Elem_Class_Modify(e,['Hide'],[]));
        r.display    =(Detect.ie?'block':'table');
        r.visibility ='visible' ;
        r.position   ='static'  ;
        for(var k in r)
         {
          if(e.style[k])
            Elem.style[k] = e.style[k];
          e.style[k]=r[k];
         };
        var r={};
        r.opacity='1';
        for(var k in r)
          if(e.style[k])
           {
            Elem.style[k] = e.style[k];
            e.style[k]=r[k];
           }
          //e.style.setProperty(k,r[k],'');

        //e.width='100%';
        //e.height='100%';
        e.IsEnded=true;
        e.Proc=false;
       }
      else
        Elem=ATo.appendChild(ElemClone);
      //var Detect=new DetectProc();
      //if(Detect.ie&&Elem.style.opacity)
      //  Elem.style.filter = "Alpha(opacity="+parseInt(100*Elem.style.opacity)+")";
      support_style(Elem.style);
      Elem.style.position='absolute';
      //Elem.style.position='relative';
      this.Elem=Elem;
      this.Elem.IsEnded=true;
      this.Elem.Proc=this;
     },

    MoveElemToBase:
     function()
     {
      //this.MoveElemTo(document_body);
      this.MoveElemTo(document.body);
     },

    Show:
     function()
     {
      if(Elem_Class_Modify(this.Elem,['Hide'],['Show']).length)
        if(this.onshow)
          this.onshow();
     },

    Hide:
     function()
     {
      if(Elem_Class_Modify(this.Elem,['Show'],['Hide']).length)
        if(this.onhide)
          this.onhide();
     }
   }
  );
