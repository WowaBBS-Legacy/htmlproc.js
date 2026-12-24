 T_Game_Fence=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      if(Detect.op)
        this.Elem.innerHTML='<img src="transparentpixel.gif" alt="" border="0" align="middle" class="prHover">';
      else
        this.Elem.innerHTML='<div class="prHover"></div>';
      this.Game=HtmlProc.Search(this.Elem,'parentNode','game');
      //var x=parseInt(this.Elem.cellIndex          );
      //var y=parseInt(this.Elem.parentNode.rowIndex);
      var c=GetCellOfElem(this.Elem);
      var x=c.x;
      var y=c.y;
      this.Coord={
        t:x%2,
        x:parseInt(x/2),
        y:parseInt(y/2)
       };
      this.Game.RegFence(
        this.Coord.t,
        this.Coord.x,
        this.Coord.y,
        this);
      this.Game.PutFence(
        this.Coord.t,
        this.Coord.x,
        this.Coord.y,
        Elem_Class_Exists(this.Elem,'Block'));
     },

    IsBlock:
     function()
     {
      return Elem_Class_Exists(this.Elem,'Block');
     },

    PutFence:
     function(z)
     {
      if(z)
        Elem_Class_Modify(this.Elem,[],['Block']);
      else
        Elem_Class_Modify(this.Elem,['Block'],[]);
     },

    onclick:
     function(Data)
     {
      this.Game.PutFence(
        this.Coord.t,
        this.Coord.x,
        this.Coord.y,
        !Elem_Class_Exists(this.Elem,'Block'));
     }
   }
  );

 CmdProcs['fence']=T_Game_Fence;
