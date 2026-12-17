function solution(k, tangerine) {
  let answer = 0;
  let countArr = [];
  let count = 1;

  tangerine.sort((a, b) => a - b);

  for (let i = 1; i <= tangerine.length; i++) {
    if (tangerine[i] === tangerine[i - 1]) {
      count++;              // 같은 크기면 개수 증가
    } else {
      countArr.push(count); // 크기가 바뀌면 지금까지 센 개수 저장
      count = 1;
    }
  }

  countArr.sort((a, b) => b - a); // 개수 많은 순으로

  let sum = 0;
  for (const c of countArr) {
    sum += c;
    answer++;
    if (sum >= k) break;
  }
  return answer;
}