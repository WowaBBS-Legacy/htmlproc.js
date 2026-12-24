// Мой скрипт для большого поля

function lr(i)
{
 for(var j=0;j<this.sz+1;j++)
  {
   this.Go(i);
   this.Go(i+1);
  }
}

this.lr=lr;

function rl(i)
{
 for(var j=0;j<this.sz+1;j++)
  {
   this.Go(i+1);
   this.Go(i);
  }
}

this.rl=rl;

function up(j)
{
 for(var i=0;i<4*this.sz;i++)
   this.lr(j+i);
}

this.up=up;

function down(j)
{
 for(var i=0;i<4*this.sz;i++)
   this.rl(j+4*this.sz-i);
}

this.down=down;

function RoboMain()
{
 for(var i=0;i<this.sz*this.sz;i++)
  {
   this.up(i);
   this.down(i+1);
  }
 alert(this.Steps.length);
}