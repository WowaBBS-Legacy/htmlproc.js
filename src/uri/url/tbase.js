<?
 Unit('URI/URL/TBase');

 Uses('URI/URL/TGetReq');
 Uses('URI/Path/TBase');

 Class TURL
 {
   Var $URL      ; // Полный адрес URL Protocol://User:Password@Domain:Port/Path?Param#ID
   Var $Protocol ; // Протокол
   Var $User     ; // Пользователь
   Var $Password ; // Пароль
   Var $Domain   ; // Домен
   Var $Port     ; // Порт
   Var $Path     ; // Путь
   Var $Param    ; // Get - запрос
   Var $ID       ; // Ссылка на элемент
   Var $ProtIP   ; // Протокол
   Var $DefPort  ; // Порт по умолчанию

   Function TURL($URL='',$URL1='')
   {
    $this->Clear();
    If($URL1)
      $this->Assign($URL1);
    If($URL)
      $this->Assign($URL);
   }

   Function &_Clone()
   {
    Return New TURL($this);
   }

   Function Clear()
   {
    $this->URL      = '' ;
    $this->Protocol = '' ;
    $this->User     = '' ;
    $this->Password = '' ;
    $this->Domain   = '' ;
    $this->Port     = 0  ;
    $this->Path     = New TPath() ;
    $this->Param    = New TGetReq() ;
    $this->ID       = False;
    $this->ProtIP   = 'tcp';
    $this->DefPort  = 0  ;
   }

   Function Assign($URL,$Z=Null)
   {
    If(Is_Object($URL))
     {
      If($URL->URL     ) $this->URL      = $URL->URL      ;
      If($URL->Protocol) $this->Protocol = $URL->Protocol ;
      If($URL->User    ) $this->User     = $URL->User     ;
      If($URL->Password) $this->Password = $URL->Password ;
      If($URL->Domain  ) $this->Domain   = $URL->Domain   ;
      If($URL->Port    ) $this->Port     = $URL->Port     ;

      If(!$URL->Path->IsNull())
        If($URL->Path->IsRoot())
          $this->Path->Assign($URL->Path);
        Else
          $this->Path->Add($URL->Path);
      //If($URL->Param   )
                         $this->Param->Assign($URL->Param->Make());
      If($URL->ID      ) $this->ID       = $URL->ID       ;
      If($URL->ProtIP  ) $this->ProtIP   = $URL->ProtIP   ;
      If($URL->DefPort ) $this->DefPort  = $URL->DefPort  ;
      Return;
     }
    // $Z - Определяет
    //$this->Clear();
    $this->URL=$URL;
    // Выделяем протокол
    If($t=Preg_Match('/^(\w+):(?:\\/\\/)?(.*)$/',$URL,$Matches))
     {
      $this->Protocol=$Matches[1];
      if(!$this->DefPort)
        $this->DefPort=Prot2Port($this->Protocol);
      $URL=$Matches[2];
     }
    If($Z===Null)
      $Z=!$t;
    // Выделяем путь
    $Matches=Explode('/',$URL,2);
    If($t=IsSet($Matches[1]))
      $Z=True;
    If(!$t&&$Z)
     {
      $Path=$Matches[0];
      $URL='';
     }
    Else
      $URL=$Matches[0];
    If($t)
     {
      $Path='/'.$Matches[1];
      //$Z=True;
     }
    If($Z)
     {
      // Выделяем ID
      $Matches=Explode('#',$Path,2);
      $Path=$Matches[0];
      If(IsSet($Matches[1]))
        $this->ID=$Matches[1];
      // Выделяем переменные запроса
      $Matches=Explode('?',$Path,2);
      $Path=$Matches[0];
      If(IsSet($Matches[1]))
        $this->Param->Assign($Matches[1]);
      If($Path&&($Path[0]!='/'))
        $this->Path->Add($Path);
      Else
        $this->Path->Assign($Path);
     }
    // Выделяем имя пользователя и пароль
    $Matches=Explode('@',$URL,2);
    If(!IsSet($Matches[1]))
      $URL=$Matches[0];
    Else
     {
      $URL=$Matches[1];
      $Matches=Explode(':',$Matches[0]);
      $this->User=$Matches[0];
      If(IsSet($Matches[1]))
        $this->Password=$Matches[1];
     }

    // Выделяем порт
    $Matches=Explode(':',$URL,2);
    If(!IsSet($Matches[1]))
      $this->Port=$this->DefPort;
    Else
     {
      $this->Port=$Matches[1];
      $URL=$Matches[0];
     }
    If($URL)
      $this->Domain=$URL;
   }

   Function Make()
   {
    $Res='';
    If($this->Domain)
     {
      If($this->Protocol)
        $Res.=$this->Protocol.'://';
      If($this->User||$this->Password)
       {
        $Res.=$this->User;
        If($this->Password)
          $Res.=':'.$this->Password;
        $Res.='@';
       }
      $Res.=$this->Domain;
      If($this->Port&&($this->Port!=$this->DefPort))
        $Res.=':'.$this->Port;
     }
    If(!$this->Path->IsNull())
     {
      $Res.=$this->Path->Make();
      $Get=$this->Param->Make();
      If($Get)
        $Res.='?'.$Get;
      If($this->ID)
        $Res.='#'.$this->ID;
     }
    Return $Res;
   }

   Function PathFrom($AURL,$Cs=False)
   {
    If(StrCaseCmp($this->Protocol,$AURL->Protocol )!=0) Return False; //Cs
    If(StrCaseCmp($this->Domain  ,$AURL->Domain   )!=0) Return False; //Cs
    If($this->User     !=$AURL->User     ) Return False;
    If($this->Password !=$AURL->Password ) Return False;
    If($this->Port     !=$AURL->Port     ) Return False;
    $this->Path->PathFrom($AURL->Path);

    $this->URL      = '' ;
    $this->Protocol = '' ;
    $this->User     = '' ;
    $this->Password = '' ;
    $this->Domain   = '' ;
    $this->Port     = 0  ;
    $this->ID       = False;
    $this->ProtIP   = 'tcp';
    $this->DefPort  = 0  ;
    Return True;
   }
 }

 EndUnit();
?>