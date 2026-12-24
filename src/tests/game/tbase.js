 T_Game_Base=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.valid.game=true;
      this.polesize={sx:3,sy:3};

      HtmlProc.MakeAll(this.Elem.firstChild);
      this.Robot=new T_Game_Robot(this);
      this.Link.LoadCode();
     },

    Generate:
     function(asx,asy)
     {
      var x,y,t,sx,sy;
      sx=this.polesize.sx=asx;
      sy=this.polesize.sy=asy;

      this.Places=new Array(sx);
      for(x=0;x<sx;x++)
       {
        this.Places[x]=new Array(sy);
        for(y=0;y<sy;y++)
          this.Places[x][y]=false;
       }

      var IsFence=new Array(4);
      for(t=0;t<4;t++)
       {
        IsFence[t]=new Array(sy);
        for(x=0;x<sx;x++)
         {
          IsFence[t][x]=new Array(sy);
          for(y=0;y<sy;y++)
            IsFence[t][x][y]=false;
         }
       }
      this.IsFence=IsFence;

      this.Fences=new Array(2);

      t=0;
      sx=this.polesize.sx+1;
      sy=this.polesize.sy;

      this.Fences[t]=new Array(sx);
      for(x=0;x<sx;x++)
       {
        this.Fences[t][x]=new Array(sy);
        for(y=0;y<sy;y++)
          this.Fences[t][x][y]=false;
       }

      t=1;
      sx=this.polesize.sx;
      sy=this.polesize.sy+1;

      this.Fences[t]=new Array(sx);
      for(x=0;x<sx;x++)
       {
        this.Fences[t][x]=new Array(sy);
        for(y=0;y<sy;y++)
          this.Fences[t][x][y]=false;
       }

      this.CurPlace=false;
      this.HtmlPole.Generate();
     },

    RobotGo:
     function(n)
     {
      var c=this.CurPlace.Coord;
      var x=c.x;
      var y=c.y;
      if(this.IsFence[n][x][y])
        return 1;
      if(n==0) y--;
      if(n==1) x--;
      if(n==2) y++;
      if(n==3) x++;
      if(this.Places[x])
        if(this.Places[x][y])
         {
          this.PutRobot(x,y);
          return 0;
         }
      alert('Вышел');
      return 2;
     },

    RegFence:
     function(t,x,y,Fence)
     {
      //alert(''+t+' '+x+' '+y);
      //Debug(''+t+' '+x+' '+y+'<br>\n');
       try {
         this.Fences[t][x][y]=Fence;
       }
       catch (e) {
         alert('Ошибка '+t+' '+x+' '+y);
         return false;
       }

     },

    PutFence:
     function(t,x,y,z)
     {
      if(!t)
       {
        if(x<this.polesize.sx)
          this.IsFence[1][x][y]=z;
        if(x>0)
          this.IsFence[3][x-1][y]=z;
       }
      else
       {
        if(y<this.polesize.sy)
          this.IsFence[0][x][y]=z;
        if(y>0)
          this.IsFence[2][x][y-1]=z;
       }
      this.Fences[t][x][y].PutFence(z);
      this.Debug();
     },

    RegPlace:
     function(x,y,Place)
     {
      this.Places[x][y]=Place;
     },

    PutRobot:
     function(x,y)
     {
      var Place=this.Places[x][y];
      if(this.CurPlace)
        this.CurPlace.PutRobot(false);
      this.CurPlace=Place;
      this.CurPlace.PutRobot(true);
      //this.Fences
      //this.Borders
      this.Debug();
     },

    Debug:
     function()
     {
      if(!this.CurPlace)
        return;
      var c=this.CurPlace.Coord,Deb='';
      Deb+=' '+c.x+' '+c.y+' ';
      if(!this.IsFence[0][c.x][c.y]) Deb+='^';     else Deb+='&nbsp;';
      if(!this.IsFence[1][c.x][c.y]) Deb+='&lt;';  else Deb+='&nbsp;';
      if(!this.IsFence[2][c.x][c.y]) Deb+='V';     else Deb+='&nbsp;';
      if(!this.IsFence[3][c.x][c.y]) Deb+='&gt;';  else Deb+='&nbsp;';
      document.getElementById('Debug').innerHTML=Deb;
      //Debug(Deb+'<br>\n');
     }
   }
  );

 CmdProcs['game']=T_Game_Base;
