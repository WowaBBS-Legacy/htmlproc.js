 T_HtmlProc_Win_Process=false;

 function T_HtmlProc_Win_MouseMove(Data)
 {
  if(!T_HtmlProc_Win_Process)
    return true;
  return T_HtmlProc_Win_Process.ongmousemove(Data);
 }

 function T_HtmlProc_Win_MouseUp  (Data)
 {
  if(!T_HtmlProc_Win_Process)
    return true;
  return T_HtmlProc_Win_Process.ongmouseup(Data);
 }

 AddEventProc('MouseMove'  ,T_HtmlProc_Win_MouseMove);
 AddEventProc('MouseUp'    ,T_HtmlProc_Win_MouseUp  );