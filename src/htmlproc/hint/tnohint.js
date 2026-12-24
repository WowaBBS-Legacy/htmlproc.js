 T_HtmlProc_Hint_NoHint=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      if(this.Elem.alt)
        this.Elem.alt='';
      if(this.Elem.title)
        this.Elem.title='';
     }

   }
  );

 CmdProcs['nohint']=T_HtmlProc_Hint_NoHint;
