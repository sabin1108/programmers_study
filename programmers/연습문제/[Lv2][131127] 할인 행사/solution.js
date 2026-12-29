function solution(want, number, discount) {
    let answer = 0;

    for (let i = 0; i <= discount.length - 10; i++) {
        const days = discount.slice(i, i + 10);

        const check = want.every((item, index) => {
            return days.filter(x => x === item).length === number[index];
        });

        if (check) {
            answer++;
        }
    }

    return answer;
}