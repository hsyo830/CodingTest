function solution(s){
    var answer = true;
    let pstr = 0;
    let ystr = 0;

    for(const str of s) {
        if(str==='p'||str==='P'){
            pstr++;
        } else if(str==='y'||str==='Y'){
            ystr++;
        }
    }
    
    answer = pstr===ystr ? true : false;

    return answer;
}