 // split returns the array that results when a string is separated into substrings
 if (String.prototype && !String.prototype.split)
   String.prototype.split =
    function(separator, limit)
    {
     var s=''+this;
     var a=new Array();
     var sepIndex;

     if(typeof separator!='string')
       return new Array(s);
     if(separator=='')
      {
       while(s.length)
        {
         a[a.length]=s.substring(0,1);
         s=s.substring(1);
         if(typeof limit=='number'&&a.length>=limit)
           break;
        }
      }
     else
      {
       while(s.length)
        {
         sepIndex = s.indexOf(separator);
         a[a.length] = s.substring(0, sepIndex);
         s = s.substring(sepIndex+separator.length);
         if (typeof limit == "number" && a.length >= limit)
           break;
         if (s.length == 0)
           a[a.length] = s;
        }
      }
     return a;
   };

 String.prototype.pad =
  function(l,s,t)
  {
   if((l-=this.length)>0)
    {
     if(!s)
       s=' ';//по умолчанию строка заполнитель - пробел
     if(t==null)
       t=1;//по умолчанию тип заполнения справа
     s=s.repeat(Math.ceil(l / s.length));
     var i=(t==0?l:(t==1?0:Math.floor(l/2)));
     s=s.substr(0,i)+this+s.substr(0,l-i);
     return s;
    }
   else
     return this;
  };

 //повторить заданную строку n раз
 String.prototype.repeat =
  function(n)
  {
   return new Array(n+1).join(this);
  };

 // fix IE5.0 String.replace
 if ('i'.replace(/i/,function(){return '';}))
  {
   // preserve String.replace
   String.prototype.string_replace = String.prototype.replace;
   // create String.replace for handling functions
   String.prototype.function_replace =
    function(regexp,replacement)
    {
     var match, newString='', string=this;
     while(match=regexp.exec(string))
      {
       // five string replacement arguments is sufficent for cssQuery
       newString+=
         string.slice(0,match.index)+
         replacement(match[0], match[1], match[2], match[3], match[4]);
       string=string.slice(match.lastIndex);
      }
     return newString+string;
    };

   // replace String.replace
   String.prototype.replace =
    function (regexp,replacement)
    {
     if(typeof replacement=='function')
       return this.function_replace(regexp,replacement);
     else
       return this.string_replace(regexp,replacement);
    };
  }
