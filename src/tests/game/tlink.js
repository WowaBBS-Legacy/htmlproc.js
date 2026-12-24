 T_Game_Link=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Game=HtmlProc.Search(this.Elem,'parentNode','game');
      this.Game.Link=this;
      this.CodeLine='0123456789QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm_-';
     },

    EnCodeInt: function(x) { return this.CodeLine.charAt(x); },
    DeCodeInt: function(x) { return this.CodeLine.indexOf(x); },

    LoadCode:
     function()
     {
      var Code=_GET.Get('Code');
      if(!Code)
       {
        this.Game.Generate(3,3);
        return;
       }
      var Res={};
      var sx=this.DeCodeInt(Code.substr(0,1));
      var sy=this.DeCodeInt(Code.substr(1,1));
      this.Game.Generate(sx,sy);
      var x=this.DeCodeInt(Code.substr(2,1));
      var y=this.DeCodeInt(Code.substr(3,1));
      this.Game.PutRobot(x,y);

      Code=Code.substr(4);
      var Bin=new Array();
      var sx=this.Game.polesize.sx;
      var sy=this.Game.polesize.sy;
      for(var i=0;i<Code.length;i++)
       {
        var c=this.DeCodeInt(Code.substr(i,1));
        var k=32;
        for(var j=0;j<6;j++)
         {
          Bin.push(c&k?1:0);
          k=k/2;
         }
       }
      var i=0;
      for(x=0;x<sx+1;x++)
        for(y=0;y<sy;y++)
          this.Game.PutFence(0,x,y,Bin[i++]);
      for(x=0;x<sx;x++)
        for(y=0;y<sy+1;y++)
          this.Game.PutFence(1,x,y,Bin[i++]);

      //alert(_GET.Hashs['Code']);
      //alert(_GET.Params[0]);
     },

    GenCode:
     function()
     {
      //this.LoadCode();
      var Res='';
      var sx=this.Game.polesize.sx;
      var sy=this.Game.polesize.sy;
      var Fences=this.Game.Fences;
      Res+=this.EnCodeInt(this.Game.polesize.sx);
      Res+=this.EnCodeInt(this.Game.polesize.sy);
      Res+=this.EnCodeInt(this.Game.CurPlace.Coord.x);
      Res+=this.EnCodeInt(this.Game.CurPlace.Coord.y);

      var r=new Array();
      for(x=0;x<sx+1;x++)
        for(y=0;y<sy;y++)
          r.push(Fences[0][x][y]?Fences[0][x][y].IsBlock():false);
      for(x=0;x<sx;x++)
        for(y=0;y<sy+1;y++)
          r.push(Fences[1][x][y]?Fences[1][x][y].IsBlock():false);
      sx=parseInt((r.length+5)/6);
      for(x=0;x<sx;x++)
       {
        var t=0;
        sy=x*6+6;
        for(y=sy-6;y<sy;y++)
          t=t*2+(r[y]?1:0);
        Res+=this.EnCodeInt(t);
       }
      return Res;
     },

    onmouseover:
     function(Data)
     {
      //alert('in');
      var href='?Code='+this.GenCode();
      //alert(href);
      //if(this.Elem.href!=href)
      //this.Elem.href=href;
      //this.Elem.attributes.setNamedItem('href',href);
      this.Elem.setAttribute('href',href);
      this.Elem.setAttribute('title',href);
      return true;
     },

    onmouseout:
     function(Data)
     {
      //alert('out');
      return true;
     }
   }
  );

 CmdProcs['gamelink']=T_Game_Link;
