 Temp_Function_Index=0;

 if(!Function.prototype.apply)
   Function.prototype.apply=
    function(obj,args)
    {
     Temp_Function_Index++;
     var fn;
     var prm;
     fn='_'+Temp_Function_Index+'_temp_function_'+Temp_Function_Index+'_';
     for(var i=0;i<args.length;i++)
       if(i)
         prm+=',args['+i+']';
       else
         prm='args[0]';
     obj[fn]=this;
     //alert(this);
     eval('obj[fn]('+prm+')');
     obj[fn]=null;
    };

 if(!Function.prototype.call)
   Function.prototype.call=
    function(obj)
    {
     Temp_Function_Index++;
     var fn;
     var prm;
     fn='_'+Temp_Function_Index+'_temp_function_'+Temp_Function_Index+'_';
     args=arguments;
     for(var i=0;i<args.length-1;i++)
       if(i)
         prm+=',args['+(i+1)+']';
       else
         prm='args[1]';
     obj[fn]=this;
     eval('obj[fn]('+prm+')');
     obj[fn]=null;
    };