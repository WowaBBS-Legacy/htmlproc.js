 T_HtmlProc_Select_Option=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      var Proc=HtmlProc.Search(this.Elem,'parentNode','selectlist');
      this.List=Proc;
     },

    onmouseover:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['NHover'],['Hover']);
     },

    onclick:
     function(Data)
     {
      if(!this.List.Select)
        return;
      this.List.Select.ValueElem.innerHTML=this.Elem.innerHTML;
      this.List.Select.ListHide();
     },

    onmouseout:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['Hover'],['NHover']);
     }
   }
  );

 CmdProcs['seloption']=T_HtmlProc_Select_Option;
