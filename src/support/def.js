 function support_style(style)
 {
 }

 function style_setopacity(style,opacity)
 {
  style.opacity = opacity;
 }

 function process_styles()
 {
  if(!document.styleSheets)
    return;
  var S=document.styleSheets;
  for(var i=0; i<S.length; i++)
   {
    var t=S[i];
    var R=false;
    if(t.rules)
      R=t.rules;
    if(t.cssRules)
      R=t.cssRules;
    //Debug(document.styleSheets[i]);
    //for(k in document.styleSheets[i])
    //  Debug(k+'<br>');
    //R=document.styleSheets[i].cssRules;
    if(R)
      for(var j=0; j<R.length; j++)
        support_style(R[j].style);
   }
 }

 AddOnLoad(process_styles);