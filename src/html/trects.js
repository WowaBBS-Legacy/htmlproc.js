
 TPoint=_Class(null,
  {
   constructor: function(x,y) { this.x=x; this.y=y; },
   Add: function(a) { return new TPoint(this.x+a.sx,this.y+a.sy); },
   Sub: function(a) { return new TPoint(this.x-a.sx,this.y-a.sy); },
   Clone: function() { return new TPoint(this.x,this.y); }
  }
 );

 TSize=_Class(null,
  {
   constructor: function(sx,sy) { this.sx=sx; this.sy=sy; },
   Add: function(a) { return new TSize(this.sx+a.sx,this.sy+a.sy); },
   Sub: function(a) { return new TSize(this.sx-a.sx,this.sy-a.sy); },
   MaximumXY: function(sx,sy) { if(this.sx<sx) this.sx=sx; if(this.sy<sy) this.sy=sy; },
   Maximum: function(a) { if(this.sx<a.sx) this.sx=a.sx; if(this.sy<a.sy) this.sy=a.sy;},
   Clone: function() { return new TSize(this.sx,this.sy); }
  }
 );

 TRect=_Class(null,
  {
   constructor: function(Point,Size)
    { this.Pos=new TPoint(Point.x,Point.y); this.Size=TSize(Size.sx,Size.sy); },
   Add: function(a) { return new TRect(this.Pos.Add(a),this.Size); },
   Sub: function(a) { return new TRect(this.Pos.Sub(a),this.Size); },
   Clone: function() { return new TRect(this.Pos,this.Size); },

   LT: function() { return this.Pos.Clone(); },
   LB: function() { return new TPoint(this.Pos.x,this.Pos.y+this.Size.sy); },
   RT: function() { return new TPoint(this.Pos.x+this.Size.sx,this.Pos.y); },
   RB: function() { return this.Pos.Add(this.Size); }
  }
 );