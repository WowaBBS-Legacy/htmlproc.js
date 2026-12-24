 T_Window=_Class(null, 
  {
   // Первое дочернее окно
   firstChild  : null,
   // Последнее дочернее окно
   lastChild   : null,
   // Родительское окно
   parentNode  : null,
   // Следующее окно того же уровня
   nextSibling : null,
   // Предыдущее окно того же уровня
   previousSibling : null,

   constructor:
    function(Params)
    {
    },

   SetOwner:
    function(Owner)
    {
     this.Owner=Owner;
    },

  }
 );
