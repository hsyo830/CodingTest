function solution(t, p) {
  var answer = 0;
  let arr = [];
  let num = "";

  for (let i = 0; i < t.length - p.length + 1; i++) {
    for (let j = i; j < p.length + i; j++) {
      num += t[j];
    }
    arr.push(Number(num));
    num = "";
  }

  answer = arr.filter((n) => n <= Number(p)).length;

  return answer;
}