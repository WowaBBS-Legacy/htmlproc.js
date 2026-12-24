 T_Game_Code=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Game=HtmlProc.Search(this.Elem,'parentNode','game');
     },

    onsubmit:
     function(Data)
     {
      //if(this.Elem.send)
      //if(this.Elem.start.accept)
      //if(this.Elem.start.accessKey)
      //  alert('Start');
      //if(this.Elem.stop.checked)
      //  alert('Stop');
      //alert(this.cmd);
      if(this.cmd=='stop')
        this.Game.Robot.Stop();
      if(this.cmd=='start')
       {
        this.Game.Robot.MaxSteps=parseInt(this.Elem.MaxSteps.value);
        if(this.Game.Robot.Compile(this.Elem.Prg.value))
          if(this.Game.Robot.Run())
           {
            this.Game.Robot.Start(this.Elem.Time.value);
            //alert(this.Game.Robot.Steps.join(' '));
           }
       }
      //alert('Send '+this.Elem.start.checked +this.Elem.stop.value);
      return false;
     },

    onclick:
     function(Data)
     {
      this.cmd=Data.Elem.name;
     }
   }
  );

 CmdProcs['code']=T_Game_Code;
