 T_HtmlProc_Hint_Link=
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
      // Поиск всплывающей подсказки
      var Proc=HtmlProc.Search(this.Elem,'nextSibling','hinttext');
      if(Proc)
        this.HintText=Proc;
      //else
      // {
      //  var e = this.Elem;
      //  do{
      //    e=e.nextSibling;
      //  }while((e.nodeName=='#text')||(e.nodeName=='BR'));
      //  this.HintText=new T_HtmlProc_Hint_Text({Elem:e});
      // }
     },

    onmousemove:
     function(Data)
     {
      this.HintText.MoveHint(Data.Event.clientX,Data.Event.clientY);
      return false;
     },

    onmouseout:
     function(Data)
     {
      this.HintText.Hide();
      return false;
     },

    onmouseover:
     function(Data)
     {
      this.HintText.SetZIndex(99);
      this.HintText.Show();
      this.HintText.ReSizeHint();
      this.HintText.MoveHint(Data.Event.clientX,Data.Event.clientY);
      return false;
     }
   }
  );

 CmdProcs['hint']=T_HtmlProc_Hint_Link;
