function solution(sizes) {
    let maxW = 0;
    let maxH = 0;

    for (const [w, h] of sizes) {
        let big = Math.max(w, h);
        let small = Math.min(w, h);

        if (big > maxW) maxW = big;
        if (small > maxH) maxH = small;
    }

    return maxW * maxH;
}