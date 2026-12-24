<?
 //*************************************************************************\\
 // Модуль : MURL                                                           \\
 // Тип    : Unit                                                           \\
 // Создан : 29.07.2002                                                     \\
 // Автор  : Савин Владимир Иванович                                        \\
 // e-mail : wowa_savin@mail.ru                                             \\
 // fido   : 2:5057/21.69 & 2:5057/21.777                                   \\
 //*************************************************************************\\
 //
 //
 //
 //

 // Описание глобальных переменных
 Global $Prot2Port;
 Global $Port2Prot;
 Global $Prot2Add ;
 Global $Add2Prot ;

 // Определение модуля
 Unit('URI/URL/MBase');

 // Подключение модулей
 Uses('MSystem');
 Uses('MSysUtil');
 Uses('URI/URL/TBase');

 // ***************************************************************************************

 $Prot2Port = Array();
 $Port2Prot = Array();
 $Prot2Add  = Array();
 $Add2Prot  = Array();

 Function AddProt($Prot,$Port)
 {
  Global $Prot2Port;
  Global $Port2Prot;

  $Prot=StrToLower($Prot);
  $Prot2Port[$Prot]=$Port;
  $Port2Prot[$Port]=$Prot;
 }

 Function Prot2Port($Data,$Data2='tcp')
 {
  Global $Prot2Port;
  $Data=StrToLower($Data);
  If(IsSet($Prot2Port[$Data]))
    Return $Prot2Port[$Data];
  Return GetServByName($Data,$Data2);
 }

 Function Port2Prot($Data)
 {
  Global $Port2Prot;
  If(IsSet($Port2Prot[$Data]))
    Return $Port2Prot[$Data];
  Return GetServByPort($Data,'tcp');
 }

 Function AddP2A($Prot,$Add)
 {
  Global $Prot2Add ;
  Global $Add2Prot ;

  $Prot = StrToLower($Prot );
  $Add  = StrToLower($Add  );
  $Prot2Add[$Prot]=$Add;
  $Add2Prot[$Add]=$Prot;
  $t=Prot2Port($Prot,'tcp');
  If(IsSet($t))
   {
    $Prot2Add[$t]=$Add;
    $Add2Prot[$Add]=$t;
   }
  $t=Port2Prot($Prot);
  If(IsSet($t))
   {
    $Prot2Add[$t]=$Add;
    $Add2Prot[$Add]=$t;
   }
 }

 Function Prot2Add($Data)
 {
  Global $Prot2Add;
  $Res=$Prot2Add[StrToLower($Data)];
  If($Res)
    Return $Res;
  Return $Data;
 }

 Function Add2Prot($Data)
 {
  Global $Add2Prot;
  $Res=$Add2Prot[StrToLower($Data)];
  If($Res)
    Return $Res;
  Return $Data;
 }

 AddProt('pop3', 110);
 AddProt('smtp',  25);
 AddProt('http',  80);
 AddProt('ftp' ,  24);

 AddP2A('ftp' ,'ftp' );
 AddP2A('http','www' );
 AddP2A('pop' ,'pop' );
 AddP2A('pop3','pop' );
 AddP2A('APop','pop' );
 AddP2A('SMTP','smtp');

 EndUnit();
?>