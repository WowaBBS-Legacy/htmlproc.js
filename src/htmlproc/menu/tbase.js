 HtmlProc_Menu_Base_Def=false;
 //HtmlProc_Menu_Base_Null=false;
 HtmlProc_Menu_Base_TimeOut=0;
 HtmlProc_Menu_Base_Count=0;

 function HtmlProc_Menu_Base_Null(AOwner)
 {
  //var span = document_body.appendChild(document.createElement("SPAN"));
  var span = document.body.appendChild(document.createElement("SPAN"));
  span.style.display = 'none';
  return new T_HtmlProc_Menu_Base({Elem:span,Owner:AOwner});
 }


 function HtmlProc_Menu_Timer100_Proc()
 {
  if(!HtmlProc_Menu_Base_TimeOut)
    return;
  HtmlProc_Menu_Base_TimeOut--;
  if(!HtmlProc_Menu_Base_TimeOut)
    if(HtmlProc_Menu_Base_Def)
      HtmlProc_Menu_Base_Def.MenuHide();
 }

 AddEventProc('Timer100'  ,HtmlProc_Menu_Timer100_Proc);

 T_HtmlProc_Menu_Base=
  _Class(T_HtmlProc_Win_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      if(Params.Owner)
        this.Owner=Params.Owner;
      else
       {
        var Proc=HtmlProc.Search(this.Elem,'parentNode','menu');
        if(Proc)
          this.Owner=Proc;
        else
          this.Owner=HtmlProc_Menu_Base_Def;
       }
      if(Params.MenuItem)
        this.MenuItem=Params.MenuItem;
      else
       {
        var Proc=HtmlProc.Search(this.Elem,'parentNode','menuitem');
        if(Proc)
          this.MenuItem=Proc;
        else
          this.MenuItem=false;
       }
      this.ActiveMenu=false;
      this.IsNotHide=this.IsVisible();
      //this.IsNotHide=!
      //  ((this.Elem.style.visibility=='hidden')||
      //  (this.Elem.style.display=='none')||
      //  Elem_Class_Exists(this.Elem,'Hide'));
      this.valid.menu=true;
     },

    MenuShow:
     function()
     {
      var lay=1;
      var e=this;
      if(this.MenuItem)
        Elem_Class_Modify(this.MenuItem.Elem,[],['Selected']);
      //Elem_Class_Modify(this.Elem,[],['Selected']);
      while(e=e.Owner)
        lay++;
      if(this.Owner)
       {
        //Debug(' '+lay);
        this.SetZIndex(lay);
        this.Show();
       }
     },

    MenuHide:
     function()
     {
      //if(this.Elem.style.position=='absolute')
      if(this.MenuItem)
        Elem_Class_Modify(this.MenuItem.Elem,['Selected'],[]);
      //Elem_Class_Modify(this.Elem,['Selected'],[]);
      if(!this.IsNotHide)
        this.Hide();
      if(this.ActiveMenu)
        this.ActiveMenu.MenuHide();
     },

    SetActiveMenu:
     function(Menu)
     {
      if(!this.ActiveMenu)
       {
        this.ActiveMenu=Menu;
        this.ActiveMenu.MenuShow();
       }
      else
      if(this.ActiveMenu.Index==Menu.Index)
       {
        this.ActiveMenu.MenuShow();
       }
      else
       {
        this.ActiveMenu.MenuHide();
        this.ActiveMenu=Menu;
        this.ActiveMenu.MenuShow();
       }
      this.SetActive();
     },

    SetActive:
     function()
     {
      if(this.Owner)
        this.Owner.SetActiveMenu(this);
     },

    onmouseover:
     function()
     {
      HtmlProc_Menu_Base_TimeOut=0;
      HtmlProc_Menu_Base_Count++;
     },

    onmouseout:
     function()
     {
      HtmlProc_Menu_Base_Count--;
      if(!HtmlProc_Menu_Base_Count)
        HtmlProc_Menu_Base_TimeOut=5;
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

 function HtmlProc_Menu_Base_Init()
 {
  //var span = document_body.appendChild(document.createElement("SPAN"));
  var span = document.body.appendChild(document.createElement("SPAN"));
  span.style.display = 'none';
  HtmlProc_Menu_Base_Def=new T_HtmlProc_Menu_Base({Elem:span});
 }

 AddOnLoad(HtmlProc_Menu_Base_Init);

 CmdProcs['menu']=T_HtmlProc_Menu_Base;
