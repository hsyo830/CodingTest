function solution(d, budget) {
  var count = 0;
  let total = 0;

  d.sort((a, b) => a - b);

  for (const num of d) {
    total += num;

    if (total > budget) {
      return count;
    }

    count++;
  }

  return count;
}
