 T_HtmlProc_Menu_Item=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);

      this.valid.menuitem=true;
      var Proc=HtmlProc.Search(this.Elem,'parentNode','menu');
      if(Proc)
        this.Menu=Proc;
      else
        this.Menu=HtmlProc_Menu_Base_Def;

      var Proc=HtmlProc.Search(this.Elem.firstChild,'nextSibling','menu');
      if(Proc)
        this.SubMenu=Proc;
      else
        this.SubMenu=HtmlProc_Menu_Base_Null(this.Menu);
     },

    CoordMenu:
     function(Data)
     {
     },

    onmouseover:
     function(Data)
     {
      if(this.SubMenu)
       {
        this.CoordMenu(Data);
        this.SubMenu.SetActive();
       }
      Elem_Class_Modify(this.Elem,['NHover'],['Hover']);
     },

    onmouseout:
     function(Data)
     {
      Elem_Class_Modify(this.Elem,['Hover'],['NHover']);
      //if(this.SubMenu)
      //  this.SubMenu.Hide();
     },

    onmousemove:
     function()
     {
      return true;
     },

    onmousedown:
     function()
     {
      return false;
     },

    onmouseup:
     function()
     {
      return false;
     }
   }
  );

 CmdProcs['item']=T_HtmlProc_Menu_Item;
