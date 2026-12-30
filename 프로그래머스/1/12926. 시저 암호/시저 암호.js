function solution(s, n) {
    let answer = '';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';

    for (const char of s) {
        if (char === ' ') {
            answer += ' ';
        } else {
            const alphabet = upper.includes(char) ? upper : lower;
            const index = alphabet.indexOf(char);

            answer += alphabet[(index + n) % 26];
        }
    }

    return answer;
}