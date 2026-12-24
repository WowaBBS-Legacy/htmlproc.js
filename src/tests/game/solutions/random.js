// Случайные ходы

function RoboMain()
{
 while(!this.IsEnd())
   this.Go(Math.random()*4);
}