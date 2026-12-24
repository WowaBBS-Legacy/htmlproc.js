<?
 //*************************************************************************\\
 // Модуль : MURLUtil                                                       \\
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
 Unit('URI/URL/MUtils');

 // Подключение модулей
 Uses('MSystem');
 Uses('MSysUtil');
 Uses('MUrl');

 // ***************************************************************************************
 Function ExtractUrlUser($Url)
 {
  If(Preg_Match('/^\w+:\/\/(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*?)\/.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*):.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*)@.*$/',$Url,$Matches))
    $Url=$Matches[1];
  Else
    Return '';
  If(Preg_Match('/^(.*)#.*$/',$Url,$Matches))
    $Url=$Matches[1];
  Return $Url;
 }

 Function ExtractUrlPath($Url)
 {
  If(Preg_Match('/^\w+:\/\/(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^.*?(\/.*)$/',$Url,$Matches))
    Return $Matches[1];
  Return '';
 }

 Function ExtractUrlPassword($Url)
 {
  If(Preg_Match('/^\w+:\/\/(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*?)\/.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*):.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*)@.*$/',$Url,$Matches))
    $Url=$Matches[1];
  Else
    Return '';
  If(Preg_Match('/^.*#(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  Else
    Return '';
  Return $Url;
 }

 Function ExtractUrlDomain($Url)
 {
  If(Preg_Match('/^\w+:\/\/(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*?)\/.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*):.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^.*@(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  Return $Url;
 }

 Function ExtractUrlProtocol($Url)
 {
  If(Preg_Match('/^(\w+):\/\/(.*)$/',$Url,$Matches))
    Return $Matches[1];
  If(Preg_Match('/^(.*?)\/.*$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*):(.*)$/',$Url,$Matches))
    Return $Matches[2];
  If(Preg_Match('/^.*@(.*)$/',$Url,$Matches))
    $Url=$Matches[1];
  If(Preg_Match('/^(.*)\..*$/',$Url,$Matches))
    $Url=$Matches[1];
  Return $Url;
 }

 /*\
 \*\ $Info['address'  ] = 'wowa@wowa' ; // E-Mail адрес     \\
 \*\ $Info['protocol' ] = 'pop3'      ; // Протокол         \\
 \*\ $Info['path'     ] = ''          ; // Путь             \\
 \*\ $Info['user'     ] = 'wowa'      ; // Имя пользователя \\
 \*\ $Info['pass'     ] = 'wowa'      ; // Пароль           \\
 \*\ $Info['domain'   ] = 'wowa'      ; // Домен            \\
 \*\ $Info['ip'       ] = '127.0.0.1' ; // Домен            \\
 \*\ $Info['protip'   ] = 'tcp'       ; // Протокол         \\
 \*\ $Info['port'     ] = '110'       ; // Порт             \\
 \*/

 // Восстанавливает недостающие поля
 Function NormUrl(&$Info)
 {
  If(Is_String($Info))
    $Info=Array('address'=>$Info);
  If(!IsSet($Info['protocol']))
    $Info['protocol']=ExtractUrlProtocol($Info['address']);
  If(!IsSet($Info['path']))
    $Info['path']=ExtractUrlPath($Info['address']);
  If(!IsSet($Info['user']))
    $Info['user']=ExtractUrlUser($Info['address']);
  If(!IsSet($Info['pass']))
    $Info['pass']=ExtractUrlPassword($Info['address']);
  If(!IsSet($Info['domain']))
    $Info['domain']=ExtractUrlDomain($Info['address']);
  If(!IsSet($Info['protip']))
    $Info['protip']='tcp';
  If(!IsSet($Info['port']))
    $Info['port']=Prot2Port($Info['protocol'],$Info['protip']);
  If(!IsSet($Info['ip']))
    $Info['ip']=GetHostByName($Info['domain']);
 }

 // Проверяет валидность EMail`а
 Function Valid_Mail($EMail)
 {
  If(EregI("^+@(+)\.({2,4}$)",$EMail,$Check))
   {
    If(HetMxrr($Check.'.'.$Check,$MxHosts))
      Return 'Valid';
    Else
      Return 'No MX for '.$Check.'.'.$Check;
   }
  Else
    Return 'Badly formed address';
 }

 // Проверяет валидность EMail`а
 Function ValidateEMail($EMail)
 {               // 28-11-2005
  Global $SERVER_NAME;
  $Res=Array(False,'');
  List($User,$Domain)=Split("@",$EMail,2);
  $tld=$Domain;
  If(!CheckDnsrr($tld,"MX"))
    Return $Res;
  If(!GetMxrr($tld,$MxHosts,$Weight))
    Return $Res;
  For($i=0;$i<Count($MxHosts);$i++)
   {
    $fp=FSockOpen($MxHosts,25);
    If($fp)
     {
      $s=0;
      $c=0;
      $Out="";
      Set_Socket_Blocking($fp,False);
      Do
       {
        $Out=FGets($fp,2500);
        If(Ereg("^220",$Out))
         {
          $s=0;
          $out="";
          $c++;
         }
        Else
          If(($c>0)&&($Out==""))
            Break;
          Else
            $s++;
          If($s==9999)
            Break;
       }
      While($Out=="");
      Set_Socket_Blocking($fp,True);
      FPuts($fp,"HELO $SERVER_NAME\n");
      $Output=FGets($fp,2000);
      FPuts($fp,"MAIL FROM: <info@".$tld.">\n");
      $Output=FGets($fp,2000);
      FPuts($fp,"RCPT TO: <$email>\n");
      $Output=FGets($fp,2000);
      If(Ereg("^250",$Output))
        $Res=True;
      Else
       {
        $Res=False;
        $Res=$output;
       }
      FPuts($fp,"QUIT\n" );
      FClose($fp);
      If($Res==True)
        Break;
     }
   }
  Return $Res;
 }

 // Проверяет валидность Url`а
 Function ValidateUrl($Url)
 {
  If(!EregI('^http://',$Url))
    Return 'N/A';
  $UrlArray=Parse_Url($Url);
  If(!$UrlArray)
    $UrlArray='80';
  If(!$UrlArray)
    $UrlArray='/';
  $Sock=FSockOpen($UrlArray,$UrlArray,&$ErrNum,&$ErrStr);
  If(!$Sock)
    Return 'DNS';
  $Dump.="GET $urlArray HTTP/1.1\r\n";
  $Dump.="Host: $urlArray\r\nConnection: close\r\n";
  $Dump.="Connection: close\r\n";
  FPuts($Sock,$Dump);
  While($Str=FGetS($Sock,1024))
   {
    If(EregI('^http/+.+ ({3}) *',$Str))
      $Res=Trim(EregI_Replace('^http/+.+({3})*',"\\1",$Str));
    If(EregI("^Content-Type: ",$Str))
      $Res=Trim(EregI_Replace('^Content-Type: ','',$Str));
   }
  FClose($sock);
  Flush();
  Return $Res;
 }

 // Определяет размер файла, если известен только его URL?
 Function GetSizeFileUrl($HostName,$FileName)
 {
  $End=False;
  $fp=FSockOpen($HostName,80,&$ErrNr,&$ErrStr)Or
    Die("$errno:$errstr");
  FPuts($fp,'HEAD '.$FileName." HTTP/1.0\n\n");
  While(!$End)
   {
    $Line=FGets($fp,2048);
    If(Trim($Line)=='')
      $End=True;
    Else
     {
      $Str=Explode(': ',$Line);
      If($Str=='Content-Length')
        Print 'Size of '.$FileName.' file '.$Str.' bytes';
     }
   }
  FClose($fp);
 }

 // Читать: http://www.php.net/manual/en/features.http-auth.php

 EndUnit();
?>