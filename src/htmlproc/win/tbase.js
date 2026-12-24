 T_HtmlProc_Win_Base=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.valid.win=true;
     },

    SetActive:
     function()
     {
     }
   }
  );

 CmdProcs['win']=T_HtmlProc_Win_Base;
