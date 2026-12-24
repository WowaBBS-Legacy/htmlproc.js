 T_Game_Pole=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Game=HtmlProc.Search(this.Elem,'parentNode','game');
      this.Game.HtmlPole=this;
      //this.Generate();
     },

    Generate:
     function()
     {
      var sx,sy,res,x,y,ts;
      var st={sx:320,sy:320,node:0.2};
      if(this.Game.polesize.sx<4)
        st.sx=320;
      else
        st.sx=this.Game.polesize.sx*100;
      if(st.sx>700)
        st.sx=700;

      if(this.Game.polesize.sy<4)
        st.sy=320;
      else
        st.sy=this.Game.polesize.sy*100;
      if(st.sy>600)
        st.sy=600;

      sx=this.Game.polesize.sx*2+1;
      sy=this.Game.polesize.sy*2+1;

      //ts='%';
      //ts='px';
      ts='';
      var ws=[parseInt(st.sx/((st.node+1)*this.Game.polesize.sx+1))]; ws[1]=parseInt(ws[0]*st.node);
      var hs=[parseInt(st.sy/((st.node+1)*this.Game.polesize.sy+1))]; hs[1]=parseInt(hs[0]*st.node);
      st.sx=ws[0]+(ws[0]+ws[1])*this.Game.polesize.sx;
      st.sy=hs[0]+(hs[0]+hs[1])*this.Game.polesize.sy;

      var res=new Array();
      res.push('<table width="'+st.sx+'" height="'+st.sy+'" align="center" cellpadding="0" cellspacing="0">');
      for(x=0;x<sx;x++)
       {
        res.push('<tr>');
        //res+='<tr height="'+(x%2?hs[0]:hs[1])+'">';
        for(y=0;y<sy;y++)
         {
          var c='pr'+(x%2?(y%2?'Place Robot':'Fence'):(y%2?'Fence':'Node'));
          if(((c=='prFence')&&((x==0)||(y==0)||(x==sx-1)||(y==sy-1)) ))
            c+=' Block';
          var s='';
          if(x==0)
            s+=' width="'+(c=='prNode'?ws[1]:ws[0])+ts+'"';
          if(y==0)
            s+=' height="'+(c=='prNode'?hs[1]:hs[0])+ts+'"';
          res.push('<td class="'+c+'"'+s+'></td>');
          //res+=''+(x==0?(c=='prNode'?ws[1]:ws[0]):'')+' '+(y==0?(c=='prNode'?hs[1]:hs[0]):'');
         }
        res.push('</tr>');
       }
      res.push('</table>');
      this.Elem.innerHTML=res.join('');
      //this.Elem.normalize();
      var Elem=this.Elem;
      if(false)
       {
        function MyHtmlProc_MakeAll()
         {
          HtmlProc.MakeAll(Elem.firstChild);
         }
        setTimeout(MyHtmlProc_MakeAll,10);
       }
      else
        HtmlProc.MakeAll(Elem.firstChild);
     }
   }
  );

 CmdProcs['pole']=T_Game_Pole;
