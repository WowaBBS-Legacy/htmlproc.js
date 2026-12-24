// Мой скрипт для поля 3*3 Метод диагоналей

function lr(i)
{
 for(var j=0;j<4;j++)
  {
   this.Go(i);
   this.Go(i+1);
  }
}

this.lr=lr;

function rl(i)
{
 for(var j=0;j<4;j++)
  {
   this.Go(i+1);
   this.Go(i);
  }
}

this.rl=rl;

function up(j)
{
 for(var i=0;i<4*3;i++)
   this.lr(j+i);
}

this.up=up;

function down(j)
{
 for(var i=0;i<4*3;i++)
   this.rl(j+4*3-i);
}

this.down=down;

function RoboMain()
{
 for(var i=0;i<4*3;i++)
  {
   this.up(i);
   this.down(i+1);
  }
}