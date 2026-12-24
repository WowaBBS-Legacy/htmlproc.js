 var Detect=new DetectProc();
 if(Detect.ie)
  {
   function style_setopacity(style,opacity)
   {
    if(style.filter)
      style.filter = style.filter+"Alpha(opacity="+parseInt(100*opacity)+")";
    else
      style.filter = "Alpha(opacity="+parseInt(100*opacity)+")";
   }

   function support_style(style)
   {
    // Поддержка полупрозрачности
    if(style.opacity)
      style_setopacity(style,style.opacity);
   }
  }
