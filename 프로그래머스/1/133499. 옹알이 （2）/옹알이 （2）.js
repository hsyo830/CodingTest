function solution(babbling) {
    let answer = 0;
    const talkArr = ["aya", "ye", "woo", "ma"];

    for (let word of babbling) {
        let prev = "";

        while (word.length > 0) {
            let found = false;

            for (const talk of talkArr) {
                if (word.startsWith(talk) && prev !== talk) {
                    word = word.slice(talk.length);
                    prev = talk;
                    found = true;
                    break;
                }
            }

            if (!found) break;
        }

        if (word.length === 0) {
            answer++;
        }
    }

    return answer;
}