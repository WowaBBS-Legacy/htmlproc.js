// Нужно обязательно сделать асинхронную и последовательную закрузку модулей!
// А то в IE5 неработает ((
var files=
 [
  'detect/browser/mbase.js'     ,
  'system.js'                   ,
  'debug.js'                    ,
  'support/array.js'            ,
  'support/function.js'         ,
  'support/def.js'              ,
  'support/ie/opacity.js'       ,
  'support/ie/cstyle.js'        ,
  'support/html/table/cell.js'  ,
//'template.js'                 ,
//'support/ie/select.js'        ,
  'html/tclass.js'              ,
  'html/mclass.js'              ,
  'html/mattributes.js'         ,
  'html/trects.js'              ,
  'html/telem.js'               ,
  'detect/browser/mtobody.js'   ,
  'uri/url/tgetreq.js'          ,
//'htmlproc/debug.js'           ,
  'htmlproc/win/mprocess.js'    ,
  'htmlproc/mbase.js'           ,
  'htmlproc/tbase.js'           ,
  'htmlproc/win/tbase.js'       ,
  'htmlproc/win/tmove.js'       ,
  'htmlproc/win/tsize.js'       ,
  'htmlproc/hint/ttext.js'      ,
  'htmlproc/hint/tlink.js'      ,
  'htmlproc/hint/tnohint.js'    ,
  'htmlproc/menu/thover.js'     ,
  'htmlproc/menu/tbase.js'      ,
  'htmlproc/menu/titem.js'      ,
  'htmlproc/menu/thitem.js'     ,
  'htmlproc/menu/tvitem.js'     ,
  'htmlproc/button/tbase.js'    ,
  'htmlproc/select/mbase.js'    ,
  'htmlproc/select/tbase.js'    ,
  'htmlproc/select/tlist.js'    ,
  'htmlproc/select/toption.js'  ,
  'htmlproc/select/tbutton.js'  ,
//  'htmlproc/select/mreplace.js' , // Отладка
  'htmlproc/mloader.js'
 ];

var res='';
var rnd=Math.random();

var IsIe4=((navigator.userAgent.toLowerCase().indexOf("msie") >= 0)&&document.all&&
  ((document.compatMode && document.compatMode.toLowerCase()!="backcompat")?document.documentElement:(document.body||null))&&
  !window.opera&&(parseInt(navigator.appVersion)==4))

for(var i=0;i<files.length;i++)
 {
  //res='';
  res+='<script src="'
  res+=path_scripts;
  res+=files[i];
  //res+='?Rnd='+rnd;
  res+='"language="Javascript">';
  res+='</script>';
  //document.write(res);
  if(IsIe4)
   {
    res+='<script src="'
    res+=path_scripts;
    res+='null.js';
    //res+='?Rnd='+rnd+'.'+i;
    res+='"language="Javascript">';
    res+='</script>';
   }
 }

if(document.AddFiles)
  for(var i=0;i<document.AddFiles.length;i++)
   {
    //res='';
    res+='<script src="'
    res+=document.AddFiles[i];
    //res+='?Rnd='+rnd;
    res+='"language="Javascript">';
    res+='</script>';

    if(IsIe4)
     {
      res+='<script src="'
      res+=path_scripts;
      res+='null.js';
      //res+='?Rnd='+rnd+'.'+i;
      res+='"language="Javascript">';
      res+='</script>';
     }
    //document.write(res);
   }
document.write(res);
document.AddFiles=null;
