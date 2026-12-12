/*
Complete the function that accepts a string parameter, and reverses each word in the string. All spaces in the string should be retained.

Examples
"This is an example!" ==> "sihT si na !elpmaxe"
"double  spaces"      ==> "elbuod  secaps"

*/

function reverseWords(str) {
  let result = "";
  let word = "";

  for (let i = 0; i <= str.length; i++) {
    if (i === str.length || str[i] === " ") {
      for (let j = word.length - 1; j >= 0; j--) {
        result += word[j];
      }
      if (i < str.length) result += " ";
      word = "";
    } else {
      word += str[i];
    }
  }

  return result;
}

console.log(reverseWords(`The quick brown fox jumps over the lazy dog`));

/*
function reverseWords(str) {
  return str.split(' ').map(function(word){
    return word.split('').reverse().join('');
  }).join(' ');
}
*/

(function () {
  console.log("immedality");
})();

var num = [1, 2, 3, 4];
console.log(...num);
