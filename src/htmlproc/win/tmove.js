 T_HtmlProc_Win_Move=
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
     },

    onmousedown:
     function(Data)
     {
      this.OldX=Data.Event.clientX;
      this.OldY=Data.Event.clientY;
      T_HtmlProc_Win_Process=this;
      return false;
     },

    ongmousemove:
     function(Data)
     {
      var wp=this.Win.GetPosition();
      wp.x =wp.x + Data.Event.clientX-this.OldX;
      wp.y =wp.y + Data.Event.clientY-this.OldY;
      this.Win.SetPosition(wp.x,wp.y);
      this.OldX=Data.Event.clientX;
      this.OldY=Data.Event.clientY;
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

 CmdProcs['move']=T_HtmlProc_Win_Move;
