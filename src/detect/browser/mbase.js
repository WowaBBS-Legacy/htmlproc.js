 function DetectProc()
 {
  this.agent  = navigator.userAgent.toLowerCase();
  this.major = parseInt(navigator.appVersion);
  this.minor = parseFloat(navigator.appVersion);

  this.db = (document.compatMode && document.compatMode.toLowerCase() != "backcompat")?
     document.documentElement
     : (document.body || null);
  this.op = !!(window.opera && document.getElementById);
  this.op6 = !!(this.op && !(this.db && this.db.innerHTML));
  this.op7 = !!(this.op && !(this.db && this.db.firstChaild));
  //if (this.op && !this.op6) document.onmousedown = new Function('e',
  //   'if (((e = e || window.event).target || e.srcElement).tagName == "IMAGE") return false;');

  // internet explorer
  this.ie = !!(this.agent.indexOf("msie") >= 0 && document.all && this.db && !this.op);
  //this.ie    = (this.agent.indexOf("msie")       !=   -1);
  this.ie3   = (this.ie && (this.major      < 4));
  this.ie4   = (this.ie && (this.major      ==    4) &&
               (this.agent.indexOf("msie 5.0")   ==   -1) &&
               (this.agent.indexOf("msie 6.0")   ==   -1));
  this.ie5   = (this.ie && (this.major      ==    4) &&
               (this.agent.indexOf("msie 5.0")   !=   -1));
  this.ie55  = (this.ie && (this.major      ==    4) &&
               (this.agent.indexOf("msie 5.5")   !=   -1));
  this.ie6   = (this.ie && (this.agent.indexOf("msie 6.0")!=-1) );
  this.iemac = !!(this.ie && this.agent.indexOf("mac") >= 0);

  // netscape
  this.ns    = ((this.agent.indexOf('mozilla')   !=   -1) &&
               ((this.agent.indexOf('spoofer')   ==   -1) &&
               (this.agent.indexOf('compatible') ==   -1)));
  this.ns4   = (this.ns && (this.major      ==    4));
  this.ns6   = (this.ns && (this.major      >=    5));

  this.ie4 = !!(this.ie && !document.getElementById);
  //this.ns4 = !!(document.layers && typeof document.classes != "undefined");
  //this.ns6 = !!(typeof window.getComputedStyle != "undefined" && typeof document.createRange != "undefined");

  this.w3c = !!(!this.op && !this.ie && !this.ns6 && document.getElementById);
  this.ce = !!(document.captureEvents && document.releaseEvents);
  this.px = (this.ns4 || this.op6)? '' : 'px';
  this.tiv = this.w3c? 40 : 10;
 }

 Detect=new DetectProc();