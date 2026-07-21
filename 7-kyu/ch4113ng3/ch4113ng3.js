function nerdify(txt){
  let result = "";
  
  for (let char of txt) {
    if (char === 'a' || char === 'A') {
      result += '4';
    } else if (char === 'e' || char === 'E') {
      result += '3';
    } else if (char === 'l') {
      result += '1';
    } else {
      result += char;
    }
  }
  
  return result;
}
console.log(nerdify("Fundamentals"));
​