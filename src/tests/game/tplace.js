 T_Game_Place=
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
      var c=GetCellOfElem(this.Elem);
      this.Coord={
        x:parseInt(c.x/2),
        y:parseInt(c.y/2)
       };
      this.Game.RegPlace(
        this.Coord.x,
        this.Coord.y,
        this);
      if(Elem_Class_Exists(this.Elem,'Robot'))
        this.Game.PutRobot(this.Coord.x,this.Coord.y);
     },

    PutRobot:
     function(z)
     {
      if(z)
        Elem_Class_Modify(this.Elem,[],['Robot']);
      else
        Elem_Class_Modify(this.Elem,['Robot'],[]);
     },

    onclick:
     function(Data)
     {
      if(!Elem_Class_Exists(this.Elem,'Robot'))
        this.Game.PutRobot(this.Coord.x,this.Coord.y);
     }
   }
  );

 CmdProcs['place']=T_Game_Place;
