// Скрипт по умолчанию

// Что бы создать функцию
function MainFunction(a)
{
 this.Go(-1); //GoRight
 this.Go(0);  //GoUp
 this.Go(1);  //GoLeft
 this.Go(2);  //GoDown
 this.Go(3);  //GoRight
 this.Go(4);  //GoUp
 this.Go(a*3);
}

this.MainFunction=MainFunction;

// Главная функция
function RoboMain()
{
 while(!this.IsEnd())
  {
   this.GoRight(); // Влево
   this.GoLeft();  // Вправо
   this.GoUp();    // Вверх
   this.GoDown();  // Вниз
   var i=0;
   var sx=this.sx; // Размер поля по горизонтали
   var sy=this.sy; // Размер поля по вертикали
   var sz=this.sz; // Размер поля - максимум из предыдущих двух
   for(var j=0;j<sx+sy;j++)
    {
     this.MainFunction(j+i++);
     this.MainFunction(j-i++);
     this.MainFunction(j+i++);
     this.MainFunction(j-i++);
    }
  }
}
