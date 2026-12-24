 T_HtmlProc_Win_Size=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);

      // Поиск перемещаемого окна
      this.Win=HtmlProc.Search(this.Elem,'parentNode','win');

      this.OldX=0;
      this.OldY=0;
      this.OldSize={sx:0,sy:0};
     },

    onmousedown:
     function(Data)
     {
      this.OldX=Data.Event.clientX;
      this.OldY=Data.Event.clientY;
      this.OldSize=this.Win.GetSize();
      T_HtmlProc_Win_Process=this;
      return false;
     },

    ongmousemove:
     function(Data)
     {
      var w=this.OldSize.sx+ Data.Event.clientX-this.OldX;
      var h=this.OldSize.sy+ Data.Event.clientY-this.OldY;
      this.Win.SetSize(w,h);
      return false;
     },

    ongmouseup:
     function(Data)
     {
      this.ongmousemove(Data);
      T_HtmlProc_Win_Process=false;
      return false;
     }
   }
  );

 CmdProcs['size']=T_HtmlProc_Win_Size;
