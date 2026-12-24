 var Detect=new DetectProc();
 //if(Detect.ie)
  {
   var res='';
   res+='.ieselect{}\n';
   res+='.ieselectvalue{cursor: default;}\n';
   res+='.ieselectbutton{background-repeat: no-repeat !important; background-position: center !important; background-image: url("arrow.gif") !important; }\n';

   function replaceSelect(elem)
   {
    var res='';
    res+='<span class="ieselect">';
    res+='<input type="hidden" value="">';
    res+='<input type="text" value="aaaaaAAAAAAAAaaaaaaa" class="ieselectvalue">';
    res+='<input type="button" class="ieselectbutton" value=" ">';
    res+='</span>';
   }
  }