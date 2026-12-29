function solution(s) {
  var answer = [-1];
  let count = 0;
  let str = s[0];

  for (let i = 1; i < s.length; i++) {
    for (let j = str.length - 1; j >= 0; j--) {
      count++;
      if (s[i] === str[j]) {
        answer.push(count);
        break;
      }
    }
    count = 0;
    if (answer.length === str.length) {
      answer.push(-1);
    }
    str += s[i];
  }
  return answer;
}
