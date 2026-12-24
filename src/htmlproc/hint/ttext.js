 T_HtmlProc_Hint_Text=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      //this.MoveElemToBase();
      this.valid.hinttext=true;
     },

    MoveHint:
     function(x,y)
     {
      var ps=new PageSize();
      var siz=this.GetSize();

      if(y+20+siz.sy+10>ps.sy)
        y-=siz.sy+10;
      else
        y+=20;
      if(x+siz.sx>ps.sx)
        x-=siz.sx+10;
      else
        x+=0;
      if(x<0)
        x=0;
      if(y<0)
        y=0;

      var po=new PageOffset();
      x+=po.x;
      y+=po.y;
      this.SetPosition(x,y);
     },

    ReSizeHint:
     function()
     {
      if(!this.zresized)
       {
        this.zresized=true;
        var siz=this.GetSize();
        var ps=new PageSize();
        if(siz.sx*4>ps.sx)
          if(siz.sx>2*siz.sy)
            this.SetSize(Math.sqrt(siz.sx*siz.sy)*3/2,null);
        //if(siz.sy>2*siz.sx)
        //  this.SetSize(Math.sqrt(siz.sx*siz.sy)*3/2,null);
       }
     }
   }
  );

 CmdProcs['hinttext']=T_HtmlProc_Hint_Text;