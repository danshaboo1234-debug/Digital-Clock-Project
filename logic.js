// ye line digital clock ka function create karega!
let updateClock = () => {
  //  ye line new  date or time ko handle karege
  let Now = new Date();
  //  ye line JavaScript me getHours() ek built-in function hai jo Date object ka part hai.
  let Hours = Now.getHours();
  /* JavaScript me getMinutes() bhi Date object ka method hai.
Ye function local time zone ke hisaab se current date object ke minutes (0 se 59) return karta hai.
*/
  let Mimutes = Now.getMinutes();
  /* JavaScript me getSeconds() bhi Date object ka method hai.
Ye function local time zone ke hisaab se current date object ke seconds (0 se 59) return karta hai.
*/
  let Seconds = Now.getSeconds();

  let ampm = Hours >= 12 ? "PM" : "AM";
  /* ye line JavaScript me ternary operator (?:) ek short form of if...else statement hai.
Ye ek hi line me condition check karke result return karta hai. */

  // ye digital 12 format m work karegi!
  Hours = Hours % 12;
  //  is line ka  matlab hai hours ko 12-hour clock format me convert karna. kardo
  Hours = Hours ? Hours : 12;
  /*iska matlab hai agar hours ki value "truthy" hai to wahi rakho, warna uski jagah 12 rakho.
Ye basically short form of if...else hai.
*/
  Hours = Hours < 10 ? "0" + Hours : Hours;
  /*iska matlab hai agar hours 10 se chhota hai to uske aage "0" laga do, warna jaisa hai waisa rehne do.
     Kyon karte hain aisa?

Ye code time ko 2-digit format me dikhane ke liye hota hai (jaise digital clock).

Normal time me agar hours = 5 hua, to display hoga 5.

Lekin clock format me hume chahiye 05.
hours < 10 → condition check karta hai

"0" + hours → string concatenation se uske aage 0 add karega

: hours → agar condition false ho (hours >= 10), to waise hi rehne dega*/

  Mimutes = Mimutes < 10 ? "0" + Mimutes : Mimutes;
  /* is line ka matlab hai Agar Minutes 10 se chhota hai to uske aage "0" laga do, warna jaisa hai waisa hi rehne do. */

  Seconds = Seconds < 10 ? "0" + Seconds : Seconds;
  /* is line ka matlab hai Agar Seconds 10 se chhota hai to uske aage "0" laga do, warna jaisa hai waisa hi rehne do. */

  let clock = document.querySelector(".digital_clock_container .clock-time");
  //  is line ka matlab hai JavaScript DOM se ek HTML element ko select karna aur usko variable clock me store karna.
  clock.innerHTML = `<span>${Hours}</span><span>:</span><span>${Mimutes}</span><span>:</span><span>${Seconds}</span> <span>${ampm}</span>`;
  /* Bahut sahi question  Chalo is line ko detail me samajhte hain:
    Step by Step Breakdown

clock.innerHTML

clock ek HTML element hai (jo aapne pehle querySelector se select kiya tha).

.innerHTML us element ke andar ka HTML content set (ya get) karta hai.

Backticks (`)

Ye template literal hote hain (ES6 feature).

Inke andar hum directly variables (${variableName}) use kar sakte hain.

${Hours}, ${Minutes}, ${Seconds}, ${ampm}

Ye variables ki values ko string ke andar insert kar dete hain.

Example: agar Hours = 12, Minutes = 05, Seconds = 30, ampm = "PM"
to ye replace ho jayega.

<span> ... </span>

Ye HTML tag hai jo text ko ek inline block banata hai.

Iska use styling ke liye hota hai (CSS se easily design kar sakte ho). */
};

//  JavaScript ka setInterval() ek built-in function hai jo kisi code ko bar-bar ek fixed time delay ke baad run karata hai.
setInterval(updateClock, 1000);
// ye line m updateClock function ko m call karta hun us k bad digital clock work karna start kardegi
updateClock();
