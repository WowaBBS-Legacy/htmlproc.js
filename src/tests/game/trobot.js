 T_Game_Robot=
  _Class(null,
   {
    constructor:
     function(Game)
     {
      this.Game=Game;
      this.MaxSteps=256*256*4;
      this.Step=0;
      this.Steps=new Array();
      this.Pos=0;
      this.IsStart=false;
      this.GoName=['U','L','D','R'];
     },

    IsEnd:function() { return this.Step<=0; },

    Go:
     function(n)
     {
      if(this.Step<0)
        return true;
      n=n&3;
      this.Step--;
      this.Steps.push(n);
      var x=this.x;
      var y=this.y;
      //alert(this.IsFence);
      if(this.IsFence[n][x][y])
        return false;
      if(n==0) y--;
      if(n==1) x--;
      if(n==2) y++;
      if(n==3) x++;
      if(this.Places[x])
        if(this.Places[x][y])
         {
          this.x=x;
          this.y=y;
          return false;
         }
      this.IsExit=this.Steps.length;
      this.Step=0;
      return true;
     },

    GoUp    : function() { return this.Go(0); },
    GoLeft  : function() { return this.Go(1); },
    GoDown  : function() { return this.Go(2); },
    GoRight : function() { return this.Go(3); },

    Compile:
      function (Code)
      {
       try {
         eval (Code);
       }
       catch (e) {
         alert('Ошибка компиляции');
         return false;
       }
       this.RoboMain=RoboMain;
       RoboMain=null;
       return true;
      },

    Run:
      function()
      {
       this.Step=this.MaxSteps;
       this.Steps=new Array();
       this.Pos=0;
       this.x=this.Game.CurPlace.Coord.x;
       this.y=this.Game.CurPlace.Coord.y;
       this.sx=this.Game.polesize.sx;
       this.sy=this.Game.polesize.sy;
       this.sz=this.sx;
       if(this.sz<this.sy)
         this.sz=this.sy;

       this.IsFence=this.Game.IsFence;
       this.Places =this.Game.Places;
       this.IsExit=0;
       try {
         this.RoboMain();
       }
       catch (e) {
         this.IsFence=null;
         this.Places=null;
         alert('Ошибка при выполнении');
         return false;
       }
       if(this.IsExit)
         alert('Вышел, ходов: '+this.IsExit);
       else
         alert('Не выходит');
       this.IsFence=null;
       this.Places=null;
       return true;
      },

    Start:
      function(time)
      {
       this.Time=parseInt(time);
       this.IsStart=true;
       var TheRobot=this;
       function RobotProc()
       {
        var z=TheRobot.IsStart;
        while(z)
         {
          var c=TheRobot.Pos++;
          if(c>=TheRobot.Steps.length)
            return;
          var c=TheRobot.Steps[c];
          z=TheRobot.Game.RobotGo(c);
          if(z==2)
            return;
         }
        setTimeout(RobotProc,TheRobot.Time);
       }
       setTimeout(RobotProc,this.Time);
      },

    Stop:
      function()
      {
       this.IsStart=false;
      }
   }
  );
