 T_HtmlProc_Select_List=
  _Class(T_HtmlProc_Menu_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      //this.MoveElemToBase();
      this.valid.selectlist=true;
      if(Params.Select)
        this.Select=Params.Select;
      else
        this.Select=HtmlProc.Search(this.Elem,'parentNode','select');
      this.MoveElemToBase();
     },

    onmousemove:
     function()
     {
      return false;
     },

    onhide:
     function()
     {
      if(this.Select)
        this.Select.ListHide();
     }
   }
  );

 CmdProcs['selectlist']=T_HtmlProc_Select_List;
