 T_HtmlProc_Menu_VItem=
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
      this.SubMenu.SetPosition(crd.x+siz.sx,crd.y);
     }
   }
  );

 CmdProcs['vitem']=T_HtmlProc_Menu_VItem;
