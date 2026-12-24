// convert Unicode to cp1251 code page
function EscapeChar($0,$1) {
//         €Ÿ = %u0410%u042F %C0%DF
//         …ð = %u0415%u0401 %C5%A8
//          ï = %u0430%u044F %E0%FF
//         ¥ñ = %u0435%u0451 %E5%B8
   var c=$1.charCodeAt(0);
   if(c>255)
   if((c>=0x410)&&(c<=0x44F))
     c-=0x410-0xC0;
   else
   if(c==0x401)
     c=0xA8;
   else
   if(c==0x451)
     c=0xB8;
   else
     return '%3F';
   if(c<16)
     return '%0'+c.toString(16).toUpperCase();
   return '%'+c.toString(16).toUpperCase();
}

function Escape(s)
{
 var r=new RegExp("([^A-Za-z0-9_\.\/ ])","g");
 var r1=new RegExp(" ","g");
 s=s.replace(r, EscapeChar).replace(r1,'+');
 //return encodeURIComponent(s);
 return s;
 //escape(s).replace(new RegExp('\\+','g'), '%2B');
}

function OnClickFunc(evt)
{
 var elm = (evt.target) ? evt.target : evt.srcElement;
 if(!elm)
   return true;
 //alert(elm.tagName);
 if(elm.tagName=='A')
  {
   JSRequest({ href:elm.href });
   return false;
  }
 return true;
}