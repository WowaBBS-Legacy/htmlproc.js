 // ***************************************************************************************

 TGetReq=_Class(null,
  {
   constructor:
    function(Str)
    {
     this.Params =new Array();
     this.Hashs  ={};
     this.Clear();
     if(Str)
       this.Assign(Str);
    },

   Clear:
    function()
    {
     this.Params =new Array();
     this.Hashs  ={};
    },

   Assign:
    function(Str)
    {
     var List=Str.split('&');
     for(var i=0;i<List.length;i++)
      {
       var p=List[i].split('=',2);
       this.Add(UrlDeCode(p[0]),p[1]?UrlDeCode(p[1]):true);
      }
    },

   _Add:
    function(Key,Value)
    {
     if(!this.Hashs[Key])
       this.Hashs[Key]=new Array();
     this.Hashs[Key].push(this.Params.length);
     this.Params.push([Key,Value]);
    },

   Add:
    function(Key,Value)
    {
     this._Add(Key,Value);
    },

   Get:
    function(Key)
    {
     var Idx=arguments.length>1?arguments[1]:false;
     //alert(this.Hashs[Key]);
     if(this.Hashs[Key]==null)
       return false;
     //alert('ok');
     var V=this.Hashs[Key];
     if(Idx==false)
       Idx=V.length-1;
     if(V[Idx]==null)
       return false;
     return this.Params[V[Idx]][1];
    },

   Put:
    function (Key,Value)
    {
     var Idx=arguments.length>2?arguments[2]:false;
     if(Idx==false)
      {
       this.Del(Key);
       this.Add(Key,Value);
       return true;
      }
     if(!this.Hashs[Key])
       return false;
     var V=this.Hashs[Key];
     if(Idx==false)
       Idx=V.length-1;
     if(!V[Idx])
       return false;
     this.Params[V[Idx]][1]=Value;
     return true;
    },

   Del:
    function (Key)
    {
     var Idx=arguments.length>1?arguments[1]:false;
     var H=this.Hashs;
     if(!H[Key])
       return false;
     H=H[Key];
     if(Idx==false)
      {
       Idx=new Array();
       for(var i in H)
         Idx[i]=i;
      }
     if(!(Idx instanceof Array))
       Idx=[Idx];
     var Res=0;
     for(var i in Idx)
      {
       i=Idx[i];
       if(i<0)
         i+=H.length;
       if(H[i])
        {
         this.Params[i]=null;
         H[i]=null;
         Res++;
        }
      }
     var R=new Array();
     for(i in H)
       if(H[i])
          R.push(H[i]);
     if(R.length)
       this.Hashs[Key]=R;
     else
       this.Hashs[Key]=null;
     return Res;
    },

   Make:
    function ()
    {
     var Res=new Array();
     for(var i in this.Params)
      {
       var v=this.Params[i];
       if(v[1]==true)
         Res.push(UrlEnCode(v[0]));
       else
         Res.push(UrlEnCode(v[0])+'='+UrlEnCode(v[1]));
      }
     return Res.join('&');
    }
  }
 );

 IntToHexCharStr='0123456789ABCDEF';
 IntToHexCharArr=[];
 HexCharToIntArr={};
 for(var i=0;i<IntToHexCharStr.length;i++)
  {
   var c=IntToHexCharStr.substr(i,1);
   IntToHexCharArr[i]=c;
   HexCharToIntArr[c.toUpperCase()]=i;
   HexCharToIntArr[c.toLowerCase()]=i;
  }


 function UrlDeCodeChar2h(Char)
 {
  var a=String.fromCharCode(
    HexCharToIntArr[Char.substr(0,1)]*16+
    HexCharToIntArr[Char.substr(1,1)]);
 }

 function UrlDeCode(Str)
 {
  var r=new RegExp("\\%([A-Fa-f0-9]{2})","g");
  var r1=new RegExp("\\+","g");
  //Str=Str.replace(r, UrlDeCodeChar2h).replace(r1,' ');
  Str=Str.replace(r1,' ');
  //return encodeURIComponent(s);
  return Str;

 }

 _GET=new TGetReq(document.location.search.substr(1));

 // ***************************************************************************************
