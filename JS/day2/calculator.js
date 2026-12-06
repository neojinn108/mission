
// JavaScript 사칙연산 계산기
// 웹 브라우저 Console에서 실행

function calculator(expression) {

    // 입력값이 문자열인지 확인
    if (typeof expression !== "string") {
        console.log("계산식을 문자열로 입력해주세요.");
        return;
    }

    // 계산식의 공백 제거
    const formula = expression.replace(/\s/g, "");

    // 숫자와 사칙연산 기호만 허용
    if (!/^[0-9+\-*/().]+$/.test(formula)) {
        console.log("올바른 계산식을 입력해주세요.");
        return;
    }

    try {
        // 계산식 실행
        // JavaScript의 사칙연산 우선순위 적용
        const result = eval(formula);

        // 0으로 나누는 경우 등 예외 처리
        if (!Number.isFinite(result)) {
            console.log("계산할 수 없는 식입니다.");
            return;
        }

        // 계산 결과 출력
        console.log(`${expression} = ${result}`);

        return result;

    } catch (error) {
        console.log("계산식에 오류가 있습니다.");
    }
}

// 기본 사칙연산 테스트
calculator("10 + 5");
calculator("10 - 5");
calculator("10 * 5");
calculator("10 / 5");

// 사칙연산 우선순위 테스트
calculator("10 + 5 * 2");
calculator("20 - 8 / 2");

// 긴 계산식 테스트
calculator("10 + 20 * 3 - 40 / 2 + 5");
calculator("100 + 20 * 3 - 40 / 2 + 10 * 2");

// 괄호를 활용한 계산
calculator("(10 + 5) * 2");

// 소수점 계산
calculator("2.5 * 4");

// 잘못된 계산식 테스트
calculator("10 / 0");
calculator("10 +");
calculator("hello");

