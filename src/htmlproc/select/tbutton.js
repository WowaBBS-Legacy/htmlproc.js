 T_HtmlProc_Select_Button=
  _Class(T_HtmlProc_Button_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Select=HtmlProc.Search(this.Elem,'parentNode','select');
      if(this.Select)
        this.Select.Button=this;
     },

    onmousedown:
     function(Data)
     {
      return false;
     },

    onmouseup:
     function(Data)
     {
      return false;
     }
   }
  );

 CmdProcs['selbutton']=T_HtmlProc_Select_Button;
