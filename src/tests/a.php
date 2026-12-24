<?
 $Res=Array(
   Array('ASUS'    ,'DRW-1608P3S'   ,4,4,3,5,4,5,5),
   Array('Pioneer' ,'DVR-111D'      ,4,4,3,5,4,5,5),
   Array('BenQ'    ,'DQ60'          ,4,2,2,5,3,5,4),
   Array('BenQ'    ,'DV1650'        ,4,4,3,5,4,5,5),
   Array('LG'      ,'GSA-4167'      ,5,4,2,5,4,5,4),
   Array('LG'      ,'GSA-H20L'      ,4,2,2,5,3,5,4),
   Array('LiteOn'  ,'SHM-165P6S'    ,2,2,2,5,2,5,5),
   Array('Sony'    ,'Sony DW-G120A' ,2,2,2,5,2,5,5),
   Array('NEC'     ,'ND-4571'       ,4,4,3,4,2,5,4),
   Array('NEC'     ,'ND-4570'       ,4,4,3,4,2,5,4),
   Array('Philips' ,'SPD6000'       ,4,3,2,4,3,5,5),
   Array('Plextor' ,'PX-755A'       ,4,4,2,5,3,5,4),
   Array('Samsung' ,'SH-S162L'      ,5,3,2,5,3,5,2),
   Array('Samsung' ,'SH-W163A'      ,4,3,3,5,5,5,2),
 );
 //$Attr=Array(0,0,1,1,1,2,2,1,2);
 $Attr=Array(0,0,2,1,2,1,1,1,2);
 ForEach($Res As $k=>$v)
  {
   $r1=0;
   ForEach($Attr As $k1=>$v1)
     If($v1)
       $r1+=$v1*$v[$k1];
   $Res[$k][]=$r1;
  }
 $Titles=Array(
  'Марка   ',
  'Модель  ',
  'DVD+R   ',
  'DVD-R   ',
  'DVD+RW  ',
  'DVD-RW  ',
  'DVD+R DL',
  'CD-R    ',
  'CD-RW   ',
  'Сумма   ',
 );
?>
<table>
 <tr>
<?
 ForEach($Titles As $k=>$v)
  {
?>
  <td>
   <?=$v; ?>
  </td>
<?
  }
?>
 </tr>
<?
 ForEach($Res As $k=>$v1)
  {
?>
 <tr>
<?
   ForEach($v1 As $v)
    {
?>
  <td>
   <?=$v; ?>
  </td>
<?
    }
?>
 </tr>
<?
  }
?>
</table>