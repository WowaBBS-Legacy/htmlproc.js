 if(!Array.prototype.push)
   Array.prototype.push=
    function(val)
    {
     for(var i=0;i<arguments.length;i++)
       this[this.length]=arguments[i];
     return this.length;
    };

 if(!Array.prototype.pop)
   Array.prototype.pop=
    function()
    {
     var t,l=this.length;
     if(l)
      {
       t=this[l-1];
       delete this[l-1];
       this.length--;
      }
     else
      t = 0;
     return t;
    };

 if(!Array.prototype.shift)
   Array.prototype.shift=
    function Array_shift()
    {
     if(this.length=0)
       return undefined;
     var res=this[0];
     for (var i=0;i<this.length-1;i++)
       this[i] = this[i+1];
     this.length--;
     return res;
    };

 // join returns a string value consisting of all the elements of an array
 // concatenated together and separated by the separator argument
 if (Array.prototype && !Array.prototype.join)
   Array.prototype.join =
    function(separator)
    {
     if (typeof separator != 'string')
       separator = ',';
     var s = '';
     for(var i=0;i<this.length;i++)
      {
       if(this[i]!=null&&this[i]!=undefined)
         s+=this[i];
       if(i!=this.length-1)
         s+=separator;
      }
     return s;
    };

 if(!Array.prototype.splice)
   Array.prototype.splice=
    function(from, len)
    {
     var right=this.slice(from+len);
     var res=this.slice(from,from+len);
     var l=from;
     this.length=l+arguments.length+right.length-2;
     for(var i=2;i<arguments.length;i++)
       this[l++]=arguments[i];
     for(var i=0;i<right.length;i++)
       this[l++]=right[i];
     return res;
    };