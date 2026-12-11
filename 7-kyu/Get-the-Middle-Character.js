/*
You are going to be given a non-empty string. Your job is to return the middle character(s) of the string.

If the string's length is odd, return the middle character.
If the string's length is even, return the middle 2 characters.
Examples:
"test" --> "es"
"testing" --> "t"
"middle" --> "dd"
"A" --> "A"

*/

/*
  - if condition based on the even and odd
  - use slice to get two charcter if it's even
*/

function getMiddle(s) {
  var mid = Math.floor(s.length / 2);
  if (s.length % 2 == 0) {
    return s.slice(mid - 1, mid + 1);
  } else {
    return s[mid];
  }
}
