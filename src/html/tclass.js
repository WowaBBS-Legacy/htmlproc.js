 T_Html_Class=_Class(null,
  {
   constructor:
    function(Params)
    {
     this.list={};
     this.Assign(Params);
    },

   Assign:
    function(Str)
    {
     var A=Str.split(' ');
     for(var i=0;i<A.length;i++)
       if(A[i])
         this.list[A[i]]=true;
    },

   toStr:
    function()
    {
     var res='';
     for(var k in this.list)
       if(this.list[k])
         if(res)
           res+=' '+k;
         else
           res=''+k;
     return res;
    },

   Del:
    function(name)
    {
     var r=this.list[name];
     this.list[name]=false;
     return r;
    },

   Add:
    function(name)
    {
     var r=this.list[name];
     this.list[name]=true;
     return r;
    },

   Exists:
    function(name)
    {
     return this.list[name];
    }
  }
 );