
function check_IsNull (Str) { return Str.length!=0 ; }
function check_True   (Str) { return true          ; }

function check_EMail  (Str)
{
 var r=new RegExp("^[\\w-]+@(?:[\\w-]+\\.)+[\\w-]+$","");
 return r.test(Str);
}

check_EMails=check_EMail;

function check_Phone  (Str)
{
 var r=new RegExp("(?:\\d\\D*){6,}","");
 return r.test(Str);
}

check_Phones=check_Phone;

//function check_EMail  (Str) { return /^[\w-]+@(?:[\w-]+\.)+[\w-]+$/.test(Str); }
//function check_EMails (Str) { return /[\w-]+@(?:[\w-]+\.)+[\w-]+/.test(Str); }
//function check_Phone  (Str) { return /(?:\d\D*){6,}/.test(Str); }
//function check_Phones (Str) { return /(?:\d\D*){6,}/.test(Str); }

function format_AsIs  (Str) { return Str           ; }
function format_MTrim (Str)
{
 Str = Str.replace(/\s+/g, " ");
 Str = Str.replace(/^\s+/g, "");
 Str = Str.replace(/\s+$/g, "");
 return Str;
}

function format_Trim (Str)
{
 Str = Str.replace(/^\s+/g, "");
 Str = Str.replace(/\s+$/g, "");
 return Str;
}

//function format_LTrim (Str) { return Str.replace(/^\s+/g, ""); }
//function format_RTrim (Str) { return Str.replace(/\s+$/g, ""); }

CheckForms={};
CheckMsgs=[
  '<font color=red>No</font>',
  '<font color=green>Yes</font>',
  '<font color=blue>Apply</font>'
];

CrCheckFields={};

function DefOutElemProc(Data,Z)
{
 if(!Data)
   return;
 if(Z==2)
   ById(Data).innerHTML=this.CheckMsgs[2];
 else
   ById(Data).innerHTML=Z?this.CheckMsgs[1]:this.CheckMsgs[0];
}

// FormName    - Имя формы
// MsgErr      - Сообщение об ошибки в случее неправильного ввода
// CheckMsgs   - Сообщения правильного и не правильного ввода
// Owner       - Внутри какого объекта он находится
// OutElem     - Элемент на который будет выводится сообщение правильного и не правильного ввода
// OutElemProc - Функция вывода на элемент сообщения правильного и не правильного ввода

TChFieldAbs=
  _Class(null,
   {
    constructor:
     function(Params)
     {
      this.FormName  = Params.FormName ;
      this.MsgErr    = Params.MsgErr   ;
      this.CheckMsgs = Params.CheckMsgs||CheckMsgs ;
      this.Owner     = Params.Owner    ;
      this.OutElem   = Params.OutElem  ;

      delete Params.OutElem;

      this.IsChecked = -1 ;
      this.OutElemProc = Params.OutElemProc||DefOutElemProc;
     },

    Form:
     function()
     {
      return document.forms[this.FormName];
     },

    SetOwner:
     function(Owner)
     {
      this.Owner=Owner;
     },

    SetChecked:
     function(Z)
     {
      if(this.IsChecked==Z)
        return;
      this.IsChecked=Z;
      this.OutElemProc(this.OutElem,Z);
      if(this.Owner)
        this.Owner.Check();
     },

    Check:
     function()
     {
      this.SetChecked(this.TestCheck());
     },

    URI:
     function()
     {
      return false;
     }
   }
  );

function DefChFieldCheckProc()
{
 this.ChField.Check();
};

function DefChFieldFormatProc()
{
 this.ChField.Format();
 this.ChField.Check();
};

// Name      - Имя INPUT поля
// CheckCmd  - Функция проверки поля
// FormatCmd - Функция правильного форматирования содержимого поля

TChInput=
  _Class(TChFieldAbs,
   {
    constructor:
     function(Params)
     {
      this.inherited().constructor.call(this,Params);
      this.Name      = Params.Name      ;
      this.CheckCmd  = Params.CheckCmd  || check_IsNull;
      this.FormatCmd = Params.FormatCmd || format_MTrim;
      var Fld=this.Field();
      Fld.ChField=this;
      Fld.onkeydown = DefChFieldCheckProc  ;
      Fld.onkeyup   = DefChFieldCheckProc  ;
      Fld.onblur    = DefChFieldFormatProc ;
     },

    Field:
     function()
     {
      return document.forms[this.FormName][this.Name];
     },

    FormatStr:
     function()
     {
      return this.FormatCmd(this.Field().value);
     },

    Format:
     function()
     {
      this.Field().value=this.FormatStr();
     },

    TestCheck:
     function()
     {
      return this.CheckCmd(this.FormatStr());
     },

    OutMsgErr:
     function()
     {
      if(!this.IsChecked&&this.MsgErr)
        alert(this.MsgErr);
     },

    SetFocus:
     function()
     {
      this.Field().focus();
     },

    URI:
     function()
     {
      var Fld=this.Field();
      return Escape(Fld.name)+'='+Escape(Fld.value);
     }
   }
  );

function CreateTChInput(Params){ return new TChInput(Params); }
CrCheckFields.Input=CreateTChInput;

TChTrue=
  _Class(TChInput,
   {
    constructor:
     function(Params)
     {
      Params.CheckCmd  = Params.CheckCmd  || check_True  ;
      Params.FormatCmd = Params.FormatCmd || format_AsIs ;
      this.inherited().constructor.call(this,Params);
     }
   }
  );

function CreateTChTrue(Params){ return new TChTrue(Params); }
CrCheckFields.True=CreateTChTrue;

// Type - Тип элемента (см. хеш CrCheckFields)

TChItems=
  _Class(TChFieldAbs,
   {
    constructor:
     function(Params)
     {
      this.Type=Params.Type||'And';
      //delete Params.Type;
      this.inherited().constructor.call(this,Params);
      this.List=[];
      var List=Params.List;
      var i=0;
      for(i=0;i<List.length;i++)
       {
        var Item=List[i];
        if(Item.constructor==Array)
          Item={List: Item};
        var Type=(Item.Type||(Item.List?(Params.Type=='Or'?'And':'Or'):'Input'));
        //alert(Type);
        Item.Type=Type;
        HashAppEndE(Item,Params);
        Item.Owner=this;
        this.List[i]=CrCheckFields[Type](Item);
       }
     },

    Format:
     function()
     {
      var i=0;
      for(i=0;i<this.List.length;i++)
        this.List[i].Format();
     },

    CheckAll:
     function()
     {
      var i=0;
      for(i=0;i<this.List.length;i++)
       if(this.List[i].CheckAll)
         this.List[i].CheckAll();
       else
         this.List[i].Check();
      this.Check();
     },

    TestCheck:
     function()
     {
      var i=0;
      var z=0;
      if(this.Type=='Or')
       {
        z=false;
        for(i=0;i<this.List.length;i++)
         if(this.List[i].IsChecked)
          {
           z=true;
           break;
          }
       }
      else
       {
        z=true;
        for(i=0;i<this.List.length;i++)
         if(!this.List[i].IsChecked)
          {
           z=false;
           break;
          }
       }
      return z;
     },

    OutMsgErr:
     function()
     {
      if(this.IsChecked)
        return;
      if(this.MsgErr)
       {
        alert(this.MsgErr);
        return;
       }
      var i=0;
      for(i=0;i<this.List.length;i++)
        if(!this.List[i].IsChecked)
         {
          this.List[i].OutMsgErr();
          break;
         }
     },

    SetFocus:
     function()
     {
      var i=0;
      for(i=0;i<this.List.length;i++)
        if(!this.List[i].IsChecked)
         {
          this.List[i].SetFocus();
          break;
         }
     },

    URI:
     function()
     {
      var i=0,res='',r;
      for(i=0;i<this.List.length;i++)
       {
        r=this.List[i].URI();
        if(r)
          if(res)
            res+='&'+r;
          else
            res=r;
       }
      return res;
     }
   }
  );

function CreateTChOr  (Params){ Params.Type='Or' ; return new TChItems(Params); }
function CreateTChAnd (Params){ Params.Type='And'; return new TChItems(Params); }

CrCheckFields.Or  =CreateTChOr  ;
CrCheckFields.And =CreateTChAnd ;

function ChForm_OnSubmit()
{
 var Frm=this.ChForm;
 Frm.CheckAll();
 if(Frm.IsChecked)
   return Frm.onsubmit?Frm.onsubmit():true;
 Frm.OutMsgErr();
 Frm.SetFocus();
 return false;
}

TChForm=
  _Class(TChItems,
   {
    constructor:
     function(Params)
     {
      this.onsubmit=Params.onsubmit;
      this.inherited().constructor.call(this,Params);
      CheckForms[this.FormName]=this;
      this.CheckAll();
      var Frm=this.Form();
      Frm.ChForm=this;
      Frm.onsubmit=ChForm_OnSubmit;
     }
   }
  );

function CreateTChForm (Params){ return new TChForm(Params); }
CrCheckFields.Form =CreateTChForm ;

function RegChForm (Params)
{
 setTimeout(
   function()
   {
    CreateTChForm (Params);
   },
   10
 );
}
