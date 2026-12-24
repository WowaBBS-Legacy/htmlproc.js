 T_HtmlProc_Menu_HItem=
  _Class(T_HtmlProc_Menu_Item,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      if(this.SubMenu)
        this.SubMenu.MoveElemToBase();
     },

    CoordMenu:
     function(Data)
     {
      var crd=this.GetPosition();
      var siz=this.GetRealSize();
      this.SubMenu.SetPosition(crd.x,crd.y+siz.sy);
     }
   }
  );

 CmdProcs['hitem']=T_HtmlProc_Menu_HItem;
