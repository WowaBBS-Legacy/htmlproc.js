 T_HtmlProc_Menu_Hover=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
     },

    onmouseover:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['NHover'],['Hover']);
     },

    onmouseout:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['Hover'],['NHover']);
     }
   }
  );

 CmdProcs['hover']=T_HtmlProc_Menu_Hover;
