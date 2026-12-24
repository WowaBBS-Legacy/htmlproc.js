// Случайные ходы

function RoboMain()
{
 var i=0;
 while(!this.IsEnd())
  {
   i+=3+Math.random()*3;
   this.Go(i);
  }
}