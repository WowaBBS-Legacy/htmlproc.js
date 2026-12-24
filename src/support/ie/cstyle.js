 if (typeof document.defaultView == 'undefined')
   document.defaultView = {};

 if (typeof document.defaultView.getComputedStyle == 'undefined')
  {
   document.defaultView.getComputedStyle =
    function(element, pseudoElement)
    {
     return element.currentStyle;
    }
  }