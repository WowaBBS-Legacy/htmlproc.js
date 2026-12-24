
 function PathAsArray(APath)
 {
  if(Is_Array($APath))
    Return $APath;
  If(Is_Object($APath))
    Return PathAsArray($APath->Path);
  If(Is_String($APath))
    Return Explode('/',StrTr(Trim($APath),'\\','/'));
  Return Array();
 }

 Class TPath Extends TProperty
 {
   Var $Path;

   Function TPath($APath='')
   {
    $this->Clear();
    If($APath)
      $this->Assign($APath);
   }

   Function &_Clone()
   {
    $Res=&New TPath($this->Path);
    Return $Res;
   }

   Function Clear()
   {
    $this->Path=Array();
   }

   Function IsNull()
   {
    Return !$this->Path;
   }

   Function Assign($APath='')
   {
    $this->Path=PathAsArray($APath);
    Return True;
   }

   Function IsFile()
   {
    If($this->Path)
      Return $this->Path[Count($this->Path)-1];
    Else
      Return false;
   }

   Function FileName()
   {
    If($this->Path)
      Return $this->Path[Count($this->Path)-1];
    Else
      Return '';
   }

   Function IsDir()
   {
    If($this->Path)
      Return !$this->Path[Count($this->Path)-1];
    Else
      Return True;
   }

   // True - если начинается не на /
   Function IsRoot()
   {
    If($this->Path)
      Return !$this->Path[0];
    Else
      Return True;
   }

   //
   Function IsDisk()
   {
    If($this->Path)
     {
      $R=$this->Path[0];
      If((StrLen($R)==2)&&($R[1]==':'))
        Return $R[0];
      Else
        Return '';
     }
    Else
      Return '';
   }

   //
   Function GetRoot()
   {
    If($this->Path)
      Return !$this->Path[0];
    Else
      Return '';
   }

   // Добавляет путь $APath справа к существующему пути
   Function Add($APath)
   {
    $APath=PathAsArray($APath);
    If(!$APath)
      Return;
    If(!$APath[0])
      Array_Splice($APath, 0, 1);
    If($this->IsDir())
      $this->Del(-1);
    Array_Splice($this->Path, Count($this->Path), 0, $APath);
   }

   // Добавляет путь $APath слева к существующему пути
   Function AddLeft($APath)
   {
    $APath=PathAsArray($APath);
    If(!$APath)
      Return;
    If(!$APath[Count($APath)-1])
      Array_Splice($APath, -1, 1);
    If($this->IsRoot())
      $this->Del(0);
    Array_Splice($this->Path, 0, 0, $APath);
   }

   Function Norm($APath=False,$APath2=False)
   {
    If(!$this->IsRoot())
      $this->AddLeft($APath);
    $i=0;
    While($i<Count($this->Path))
     {
      $Name=$this->Path[$i];
      If($Name=='.')
       {
        $this->Del(0,$i+1);
        $i=0;
       }
      ElseIf($Name=='..')
       {
        If($i>0)
         {
          $i--;
          $this->Del($i,2);
         }
        Else
          $this->Del(0);
       }
      Else
        $i++;
     }
   }

   Function Get($Key)
   {
    Return $this->Path[$Key];
   }

   Function Put($Key,$Value)
   {
    $this->Path[$Key]=$Value;
    Return True;
   }

   Function Del($Idx,$Count=1)
   {
    Return Array_Splice($this->Path, $Idx, $Count);
   }

   Function Make()
   {
    Return Implode('/', $this->Path);
   }

   Function Len()
   {
    Return Count($this->Path);
   }

   Function Cmp($APath,$Cs=NULL)
   {
    $APath=PathAsArray($APath);
    $C=Count($this->Path);
    If($C!=Count($APath))
      Return False;
    If($Cs)
     {
      For($i=0;$i<$C;$i++)
        If($this->Path[$i]!=$APath[$i])
          Return False;
     }
    Else
     {
      For($i=0;$i<$C;$i++)
        If(strcasecmp($this->Path[$i],$APath[$i]))
          Return False;
     }
    Return True;
   }

   Function Compare($APath,$Cs=False)
   {
    $APath=PathAsArray($APath);
    $C=Min(Count($this->Path),Count($APath));
    If($Cs)
     {
      For($i=0;$i<$C;$i++)
        If($this->Path[$i]!=$APath[$i])
          Return $i;
     }
    Else
     {
      For($i=0;$i<$C;$i++)
        If(StrCaseCmp($this->Path[$i],$APath[$i])!=0)
          Return $i;
     }
    Return $C;
   }

   Function PathFrom($APath,$Cs=False)
   {
    $i=$this->Compare($APath);
    If($i)
      $this->Del(0,$i);
    $c=$APath->Len()-$i-1;
    If($c>0)
      $this->AddLeft(Str_Repeat('../',$c));
   }
 }

 EndUnit();
?>