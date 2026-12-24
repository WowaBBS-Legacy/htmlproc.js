function RoboMain() {
   this.step(0);
   alert(this.IsEnd());
}

this.step = function step(i) {
   if (this.IsEnd()) return;
   if (i == 9) return;
   for (var d = 0; d < 4 && !this.IsEnd();d++) {
      this.Go(d); 
      this.step(i+1);
   }
}