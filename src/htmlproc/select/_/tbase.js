
 T_HtmlProc_Select_Base=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.valid.select=true;

      if(this.Elem.nodeName=='SELECT')
       {
        var es=this.GetSize();
        var OldElem=this.Elem;
        var Siz=this.GetSize();
        var ParentElem=OldElem.parentNode;

        // Главный элемент
        var SelElem =document.createElement('SPAN');
        SelElem.className=OldElem.className;
        //SelElem.style=OldElem.style;
        Elem_Class_Modify(SelElem,[],['prSelect']);
        SelElem = ParentElem.insertBefore(SelElem, OldElem);
        SelElem.innerHTML=
          '<input type="text" value="aaaaaAAAAAAAAaaaaaaa" readonly class="ieSelVal">'+
          '<span class="prSelectButton">'+
          '<input class="SelectButton" type="button" value="">'+
          '</span>';
        this.AssignElem(SelElem);

        // Список значений
        var ListElem =document.createElement('DIV');
        ListElem.className=OldElem.className;
        //ListElem.style=OldElem.style;
        Elem_Class_Modify(ListElem,['prSelect'],['prSelectList','Hide','Float']);
        ListElem = ParentElem.insertBefore(ListElem, OldElem);
        //ListElem = SelElem.appendChild(ListElem);
        Create_SelectList(OldElem.firstChild,ListElem);

        this.Options=HtmlProc.ElemGetProc(ListElem);

        // Прячем старый Select
        OldElem.style.display='none';
        this.SetSize(Siz.sx,Siz.sy);
        return;
       }

      // Поиск списка опций
      var Proc=HtmlProc.Search(this.Elem.firstChild,'nextSibling','selectlist');
      if(Proc)
        this.Options=Proc;
      else
        this.Options=false;
     },

    onclick:
     function(Data)
     {
      if(!this.Options)
        return true;
      if(this.Options.IsVisible())
        this.Options.Hide();
      else
       {
        var cp=this.GetPosition();
        var cs=this.GetSize();
        this.Options.SetPosition(cp.x,cp.y+cs.sy);
        var ps=new PageSize();
        //this.Options.Elem.style.maxHeight=' '+parseInt(ps.sy/2)+'px';
        //alert(this.Options.GetSize().sx);
        this.Options.SetActive();
        //this.Options.SetSize(40,40);
        var fs=this.Options.GetFullSize();
        var bs=this.Options.BorderSize();
        fs.sx+=bs.sx;
        fs.sy+=bs.sy;

        if(fs.sx<cs.sx)
          fs.sx=cs.sx
        var z=false;
        if(fs.sy>(ps.sx/3))
          fs.sy=ps.sx/3;
        if(fs.sy>300)
          fs.sy=300;
        this.Options.SetSize(fs.sx,fs.sy);
        var ss=this.Options.ScrollSize();
        if(ss.sy>10)
          this.Options.SetSize(fs.sx+ss.sx,fs.sy);
       }
      return false;
     }
   }
  );

 CmdProcs['select']=T_HtmlProc_Select_Base;
