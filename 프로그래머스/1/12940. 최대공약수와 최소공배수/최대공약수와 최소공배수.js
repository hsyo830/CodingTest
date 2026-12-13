function solution(n, m) {
  var answer = [];
  let bigger = n < m ? m : n;
  let smaller = bigger === n ? m : n;

  for (let i = bigger; i >= 1; i--) {
    if (n % i === 0 && m % i === 0) {
      answer.push(i);
      break;
    }
  }

  if (bigger % smaller === 0) {
    answer.push(bigger);
    return answer;
  }

  for (let i = smaller; i <= n * m; i++) {
    if (i % n === 0 && i % m === 0) {
      answer.push(i);
      break;
    }
  }

  return answer;
}
