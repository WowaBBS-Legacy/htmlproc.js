<?  /* ?> */
 Include 'System.php';

 Uses('MSystem');
 Uses('MError' );
 Uses('MDebug' );

 Uses('Script/JS/MPacker');

 $Files=Explode("\n",LoadText('all.txt'));
 $Res=Array();
 ForEach($Files As $File)
  {
   $File=Trim($File);
   If($File&&$File{0}!=' ')
    {
     $R=LoadFile('./'.$File);
     $R=Pack_JS($R);
     $Res[]=$R;
    }
  }
 SaveFile('all_o.js',Implode("\n",$Res));

 // Test

 //Echo Pack_PHP(LoadFile(__FILE__));
 //Echo 1;
 //Echo
 //ECHO Pack_JS(LoadFile('system.js'));
 //Echo 2;

?>