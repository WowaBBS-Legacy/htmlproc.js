 T_HtmlProc_Button_Image=
  _Class(T_HtmlProc_Base,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Button=new T_Html_Elem(this.Elem.nextSibling);
     },

    onmousedown:
     function(Data)
     {
//var evt = document.createEvent("MouseEvents");
//evt.initMouseEvent("click", false, false, window, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, td_for_event);
//td_for_event.dispatchEvent(evt);      //alert(Data.Event);
      //var evt = new Event();
      var r='';
      for(var i in Data.Event)
        r+=' '+i;
      //alert(r);
      //alert(Data.Event.type);
      // in IE: >>>>>>>>>>>>>>>>>>
      oButton.fireEvent("onclick",Evt);

      var evt = document.createEvent('MouseEvents');
      //var evt = document.createEvent('mousemove');
      //evt.initEvent("mouseover", true, true);
      //evt.initMouseEvent("mouseover", false, false, window, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, this.Button.Elem);
      evt.initMouseEvent(
        'onmousedown',
        //Data.Event.type,
        Data.Event.bubbles,
        Data.Event.cancelable,
        Data.Event.view,
        Data.Event.detail,
        Data.Event.screenX,
        Data.Event.screenY,
        Data.Event.clientX,
        Data.Event.clientY,
        Data.Event.ctrlKey,
        Data.Event.altKey,
        Data.Event.shiftKey,
        Data.Event.metaKey,
        Data.Event.button,
        Data.Event.relatedTarget
      );
      //evt.target=this.Button.Elem.target;
      //evt.currentTarget=this.Button.Elem.currentTarget;
      //document.body.dispatchEvent(evt);
      this.Button.Elem.dispatchEvent(evt);
      //this.Elem.dispatchEvent(evt);
      //this.Button.Elem.dispatchEvent(Data.Event);
      //this.Button.Elem.onmouseover(Data.Event);
      //this.Button.Elem.focus(false);
     },

    onmouseup:
     function(Data)
     {
      var evt = document.createEvent('MouseEvents');
      //alert('mouseout');
      evt.initMouseEvent(
        'onmouseup',
        //Data.Event.type,
        Data.Event.bubbles,
        Data.Event.cancelable,
        Data.Event.view,
        Data.Event.detail,
        Data.Event.screenX,
        Data.Event.screenY,
        Data.Event.clientX,
        Data.Event.clientY,
        Data.Event.ctrlKey,
        Data.Event.altKey,
        Data.Event.shiftKey,
        Data.Event.metaKey,
        Data.Event.button,
        //Data.Event.relatedTarget
        this.Button.Elem
      );
      this.Button.Elem.dispatchEvent(evt);
     },

    onmouseover:
     function(Data)
     {
      var evt = document.createEvent('MouseEvents');
      //alert('mouseout');
      evt.initMouseEvent(
        'mouseover',
        //Data.Event.type,
        Data.Event.bubbles,
        Data.Event.cancelable,
        Data.Event.view,
        Data.Event.detail,
        Data.Event.screenX,
        Data.Event.screenY,
        Data.Event.clientX,
        Data.Event.clientY,
        Data.Event.ctrlKey,
        Data.Event.altKey,
        Data.Event.shiftKey,
        Data.Event.metaKey,
        Data.Event.button,
        //Data.Event.relatedTarget
        this.Button.Elem
      );
      this.Button.Elem.dispatchEvent(evt);
     },

    onmouseout:
     function(Data)
     {
      var evt = document.createEvent('MouseEvents');
      alert('mouseout');
      evt.initMouseEvent(
        'mouseout',
        //Data.Event.type,
        Data.Event.bubbles,
        Data.Event.cancelable,
        Data.Event.view,
        Data.Event.detail,
        Data.Event.screenX,
        Data.Event.screenY,
        Data.Event.clientX,
        Data.Event.clientY,
        Data.Event.ctrlKey,
        Data.Event.altKey,
        Data.Event.shiftKey,
        Data.Event.metaKey,
        Data.Event.button,
        //Data.Event.relatedTarget
        this.Button.Elem
      );
      //this.Button.Elem.dispatchEvent(evt);
      //var evt = document.createEvent('MouseEvents');
      //evt.initMouseEvent("mouseout", false, false, window, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, this.Button.Elem);
      //this.Button.Elem.dispatchEvent(evt);
      //var evt = new Event;
      /*
      var evt = document.createEvent('mousemove');
      evt.initEvent("mouseout", true, true);
      document.body.dispatchEvent(evt);
      this.Button.Elem.dispatchEvent(evt);
      */
            //MSDN fireEvent("onclick");

      //this.Button.Elem.dispatchEvent(Data.Event);
      //this.Button.Elem.blur();
      //this.Button.Elem.onmouseout(Data.Event);
     }
   }
  );

 CmdProcs['btnimg']=T_HtmlProc_Button_Image;
