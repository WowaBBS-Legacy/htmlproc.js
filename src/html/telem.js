 T_Html_Elem=
  _Class(null,
   {
    constructor:
     function(Elem)
     {
      // Элемент на который действует
      this.Elem        = Elem ;
     },

    Elem_Assign:
     function(Elem)
     {
      this.Elem=Elem;
     },

    Elem_Clear:
     function(Elem)
     {
      this.Elem=null;
     },

    Elem_MoveTo:
     function(ATo)
     {
      var Elem=this.Elem;
      var PElem=Elem.parentNode;
      var ElemClone=Elem.cloneNode(true);
      PElem.removeChild(Elem);
      if(ElemClone.nodeName.toLowerCase()=='table')
       {
        var Elem = ATo.appendChild(document.createElement("DIV"));
        //Elem.style.width=1;
        //ElemClone.height='100%';
        //ElemClone.width='100%';
        var e=Elem.appendChild(ElemClone);
        this._SubWin=e;
        var Detect=new DetectProc();
        var r={};
        Elem_Class_Modify(Elem,[],Elem_Class_Modify(e,['Hide'],[]));
        r.display    =(Detect.ie?'block':'table');
        r.visibility ='visible' ;
        r.position   ='static'  ;
        for(var k in r)
         {
          if(e.style[k])
            Elem.style[k] = e.style[k];
          e.style[k]=r[k];
         };
        var r={};
        r.opacity='1';
        for(var k in r)
          if(e.style[k])
           {
            Elem.style[k] = e.style[k];
            e.style[k]=r[k];
           }
          //e.style.setProperty(k,r[k],'');

        //e.width='100%';
        //e.height='100%';
       }
      else
        Elem=ATo.appendChild(ElemClone);
      //var Detect=new DetectProc();
      //if(Detect.ie&&Elem.style.opacity)
      //  Elem.style.filter = "Alpha(opacity="+parseInt(100*Elem.style.opacity)+")";
      support_style(Elem.style);
      Elem.style.position='absolute';
      this.Elem=Elem;
     },

    Elem_MoveToBase:
     function()
     {
      //this.Elem_MoveTo(document_body);
      this.Elem_MoveTo(document.body);
     },

    Show:
     function()
     {
      Elem_Class_Modify(this.Elem,['Hide'],['Show']);
     },

    Hide:
     function()
     {
      Elem_Class_Modify(this.Elem,['Show'],['Hide']);
     },

    IsVisible:
     function()
     {
      return!
        ((this.Elem.style.visibility=='hidden')||
        (this.Elem.style.display=='none')||
        Elem_Class_Exists(this.Elem,'Hide'));
     },

    GetRelativePos:
     function()
     {
      var st = document.defaultView.getComputedStyle(this.Elem, "");
      var s2 = this.Elem.style;
      var r={x:Number.NaN,y:Number.NaN};

      if(this._P_X_)
        r.x=this._P_X_;
      //else
      //if(s2.left)
      //  r.x = parseInt(s2.left );
      //if(st.left&&isNaN(r.x))
      //  r.x = parseInt(st.left );
      if(isNaN(r.x))
        r.x=this.Elem.offsetLeft;

      if(this._P_Y_)
        r.y=this._P_Y_;
      //else
      //if(s2.top)
      //  r.y = parseInt(s2.top );
      //if(st.top&&isNaN(r.y))
      //  r.y = parseInt(st.top );
      if(isNaN(r.y))
        r.y=this.Elem.offsetTop;

      return r;
     },

    SetRelativePos:
     function(x,y)
     {
      if(x!=null)
       {
        this._P_X_=x;
        this.Elem.style.left=''+x+'px';
       }
      if(y!=null)
       {
        this._P_Y_=y;
        this.Elem.style.top =''+y+'px';
       }
     },

    GetPosition:
     function()
     {
      var e=this.Elem;
      var r={x:0,y:0};
      while(e)//&&e.tagName!='html')
       {
        //x+=obj.offsetLeft ; //if(sx=obj.scrollLeft ) x-= sx;
        //y+=obj.offsetTop  ; //if(sy=obj.scrollTop  ) y-= sy;

        //if(obj.style.borderTopWidth !='') x+=parseInt(obj.style.borderTopWidth );
        //if(obj.style.borderLeftWidth!='') y+=parseInt(obj.style.borderLeftWidth);

        r.x+=e.offsetLeft ;
        r.y+=e.offsetTop  ;
        //if(e.style)
        //  if(e.style.position=='absolute')
        //    break;
        e=e.offsetParent;
       }
      return r;
     },

    GetPosition2:
     function()
     {
      var e=this.Elem;
      var r={x:0,y:0};

      if(e.offsetParent)
       {
        while(e.offsetParent)
         {
          r.x+=e.offsetLeft ;
          r.y+=e.offsetTop  ;
          e = e.offsetParent;
         }
       }
      else
       if(e.x||e.y)
         return {x:e.x,y:e.y};
       else
       if(e.pageX||e.pageY)
         return {x:e.pageX,y:e.pageY};
      return r;
     },

    SetPosition:
     function(x,y)
     {
      var p=this.GetPosition();
      var d=this.GetRelativePos();
      if(x!=null)
        x+=this.Elem.offsetLeft-p.x;
        //x+=d.x-p.x;
        //x+=0-p.x;
      if(y!=null)
        y+=this.Elem.offsetTop -p.y;
        //y+=d.y-p.y;
        //y+=0-p.y;
      this.SetRelativePos(x,y);
     },

    SetZIndex:
     function(ZIndex)
     {
      this.Elem.style.zIndex=ZIndex;
     },

    // Видимая часть вместе со скролом и бордюром
    GetSize:
     function()
     {
      var r=new TSize(this.Elem.offsetWidth,this.Elem.offsetHeight);
      if(!this._SubWin)
        return r;
      r.MaximumXY(this._SubWin.offsetWidth,this._SubWin.offsetHeight);
      return r;
     },

    // Полный размер
    GetFullSize:
     function()
     {
      var r= new TSize(this.Elem.scrollWidth,this.Elem.scrollHeight);
      if(!this._SubWin)
        return r;
      r.MaximumXY(this._SubWin.scrollWidth,this._SubWin.scrollHeight);
      return r;
     },

    // Видимая часть на экране
    GetRealSize:
     function()
     {
      var r= new TSize(this.Elem.clientWidth,this.Elem.clientHeight);
      r.MaximumXY(this.Elem.offsetWidth,this.Elem.offsetHeight);
      if(!this._SubWin)
        return r;
      r.MaximumXY(this._SubWin.clientWidth,this._SubWin.clientHeight);
      return r;
     },

    SetSize:
     function(sx,sy)
     {
      if(sx!=null)
       {
        sx=parseInt(sx);
        this.Elem.style.width=''+(sx<0?0:sx)+'px';
        if(this._SubWin)
          if(this._SubWin.nodeName=='TABLE')
              if(this._SubWin.width!='100%')
                 this._SubWin.width='100%';
       }
      if(sy!=null)
       {
        sy=parseInt(sy);
        this.Elem.style.height=''+(sy<0?0:sy)+'px';
       }
     },

    BorderSize:
     function()
     {
      var st = document.defaultView.getComputedStyle(this.Elem, "");
      var r={};
      r.sx1 = parseInt(st.borderLeftWidth   );
      r.sx2 = parseInt(st.borderRightWidth  );
      r.sy1 = parseInt(st.borderTopWidth    );
      r.sy2 = parseInt(st.borderBottomWidth );
      r.sx=r.sx1+r.sx2;
      r.sy=r.sy1+r.sy2;
      return r;
     },

    ScrollSize:
     function()
     {
      var r=this.GetSize();
      var d=this.GetRealSize();
      var b=this.BorderSize();
      r.sx-=d.sx+b.sx;
      r.sy-=d.sy+b.sy;
      return r;
     },

    Class_Get:
     function()
     {
      return new T_Html_Class(this.Elem.className);
     },

    Class_Put:
     function(Class)
     {
      this.Elem.className=Class.toStr();
     },

    Class_Modify:
     function(Dels,Adds)
     {
      var ocl=this.Elem.className;
      var c=new T_Html_Class(ocl);
      var r=new Array();
      if(Dels)
        for(i=0;i<Dels.length;i++)
          if(c.Del(Dels[i]))
            r.push(Dels[i]);
      if(Adds)
        for(i=0;i<Adds.length;i++)
          c.Add(Adds[i]);
      var cl=c.toStr();
      if(cl!=ocl)
       {
        this.Elem.className=cl;
        //alert(
        //  'node: '+this.Elem.nodeName +'\n'+
        //  'ocl: '+ocl                 +'\n'+
        //  'ncl: '+cl                  +'\n'+
        //  'del: '+Dels.join(' ')      +'\n'+
        //  'add: '+Adds.join(' ')      +'\n'+
        //  'res: '+r.join(' ')
        //  );
       }
      return r;
     },

    Class_Exists:
     function(Name)
     {
      var c=new T_Html_Class(this.Elem.className);
      return c.Exists(Name);
     }
   }
  );
