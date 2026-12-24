 T_HtmlProc_Button_Base=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      Elem_Class_Modify(this.Elem,[],['Button']);
      this.valid.button=true;
      this.IsMouseDown=false;
     },

    SetDown:
     function(z)
     {
      if(z)
        Elem_Class_Modify(this.Elem,['Up'],['Down']);
      else
        Elem_Class_Modify(this.Elem,['Down'],['Up']);
     },

    onmouseover:
     function(Data)
     {
      //if(this.IsMouseDown)
      //  Elem_Class_Modify(this.Elem,['Up'],['Down']);
      Elem_Class_Modify(this.Elem,['NHover'],['Hover']);
      return false;
     },

    onmouseout:
     function(Data)
     {
      //if(this.IsMouseDown)
      //  Elem_Class_Modify(this.Elem,['Down'],['Up']);
      Elem_Class_Modify(this.Elem,['Hover'],['NHover']);
      return false;
     },

    onmousedown:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['Up'],['Down']);
      this.IsMouseDown=true;
      return false;
     },

    onmouseup:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['Down'],['Up']);
      this.IsMouseDown=false;
      return false;
     },

    onclick:
     function(Data)
     {
      return false;
     }
   }
  );

 CmdProcs['button']=T_HtmlProc_Button_Base;
