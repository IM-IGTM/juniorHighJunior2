window.onload = function () {
  // -----------------------------
  // 0. 학생 이름 (결과에서 사용)
  // -----------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const studentNameValue = urlParams.get("studentName") || "이름 정보 없음";

  // =============================
  // 1. 데이터 세트 정의
  // =============================

  // 1-1) 영어 → 한국어 단어 맞추기
  const engToKorPairs = [
    ["outpace", "앞지르다, 앞서다"],
    ["dimension", "크기, 규모 / 차원"],
    ["convention", "관습, 관례 / 대회[협의회]"],
    ["enthusiastic", "열렬한"],
    ["contention", "논쟁, 주장"],
    ["confinement", "갇힘, 얽매임"],
    ["cavity", "충치, 구멍"],
    ["journey", "여행"],
    ["administrator", "관리자, 행정인"],
    ["reliance", "의존, 의지"],
    ["punishment", "처벌"],
    ["finance", "재원[자금], 금융, 자금을 대다"],
    ["visual", "시각의"],
    ["rephrase", "바꾸어 말하다"],
    ["infinity", "무한대"],
    ["firm", "굳은, 단단한, 회사"],
    ["pin", "핀 / 비밀번호"],
    ["retention", "보유[유지] / 기억력"],
    ["crumple", "구기다, 구겨지다"],
    ["courageous", "용감한"],
    ["reproduction", "재생산, 번식, 복사, 생식"],
    ["consul", "상담하다, 상의하다"],
    ["total", "전체의, 합계"],
    ["default", "디폴트 / 채무 불이행"],
    ["scornful", "경멸하는"],
    ["evolutionary", "진화의"],
    ["picker", "수확하는 사람 [기계]"],
    ["fade", "서서히 사라지다, 점점 희미해지다"],
    ["optional", "선택적인"],
    ["torture", "고문, 고문하다"],
    ["reinforce", "강화하다"],
    ["concussion", "뇌진탕"],
    ["goddess", "여신"],
    ["booster", "촉진제"],
    ["mitigation", "완화, 경감"],
    ["medieval", "중세의"],
    ["blessing", "축복, 승인"],
    ["predisposition", "경향, 성향"],
    ["unify", "통합하다"],
    ["raid", "습격, 급습"],
    ["accustom", "익히다 / 익숙해지다"],
    ["estate", "사유지[토지]"],
    ["artificial", "인공의"],
    ["manure", "거름, 거름을 주다"],
    ["concept", "개념"],
    ["performance", "공연"],
    ["Christian", "기독교의, 기독교도"],
    ["conclusion", "결론"],
    ["deform", "변형시키다"],
    ["glory", "영광"],
    ["deluxe", "고급의"],
    ["unobtrusive", "야단스럽지 않은, (불필요하게) 관심을 끌지 않는"],
    ["extracurricular", "과외의, 전규 교과 외의"],
    ["outrage", "격분, 격노, 격분하게 만들다"],
    ["relatively", "비교적"],
    ["generate", "발생시키다, 만들어내다"],
    ["extensive", "광범위한, 폭넓은"],
    ["quote", "인용하다"],
    ["include", "포함하다"],
    ["tenant", "세입자, 임차인"],
    ["haunt", "귀신이 나타나다"],
    ["whoever", "누구든 ~하는 사람"],
    ["vary", "서로 다르다"],
    ["sob", "흐느끼다"],
    ["factual", "사실에 기반을 둔"],
    ["repetitive", "반복적인"],
    ["outward", "표면상의, 밖으로 향하는"],
    ["logical", "논리적인, 타당한"],
    ["constantly", "끊임없이, 거듭"],
    ["delegate", "대표, 위임하다"],
    ["automation", "자동화"],
    ["brilliant", "훌룡한, 멋진"],
    ["centralize", "중앙집권화하다"],
    ["revolve", "들다[회전하다]"],
    ["threaten", "협박하다, 위협하다"],
    ["gamble", "도박을 하다"],
    ["gemstone", "(보석의) 원석"],
    ["interestingly", "흥미롭게도"],
    ["innate", "타고난, 선천적인"],
    ["primarily", "주로"],
  ];

  // 1-2) 한국어 → 영어 맞추기
  const korToEngPairs = [
    ["배짱, 소화기관", "gut"],
    ["사업가[기업가]", "entrepreneur"],
    ["아일랜드 사람들, 아일랜드의", "Irish"],
    ["가지고 오다", "fetch"],
    ["약사", "pharmacist"],
    ["달력", "calendar"],
    ["토템 숭배 [신앙]", "totemism"],
    ["신입자", "newcomer"],
    ["잘 상하는", "perishable"],
    ["단호한", "adamant"],
    ["임대차 계약, 임대하다", "lease"],
    ["만", "gulf"],
    ["연기자", "performer"],
    ["회상, 회고", "retrospect"],
    ["상식적인", "commonsense"],
    ["식물학", "botany"],
    ["뛰어남, 탁월함", "excellence"],
    ["기둥", "pillar"],
    ["청구되는, 책망 / 견책 / 죄를 져야 할", "chargeable"],
    ["이전의, 사전의", "prior"],
    ["전달, 전송", "transmission"],
    ["망치다", "spoil"],
    ["극심한 공포, 공황, 공황 상태에 빠지다", "panic"],
    ["피난, 대피", "evacuation"],
    ["밀어 넣다 / 벼락치기 공부를 하다", "cram"],
    ["교육자", "educator"],
    ["교황", "pope"],
    ["알아보다, 인식하다", "recognize"],
    ["재주, 요령", "knack"],
    ["수송, 차량, 이동", "transportation"],
    ["미학", "esthetics"],
    ["매월의, 매월", "monthly"],
    ["혁신하다, 획기적으로 하다", "innovate"],
    ["체육관", "gymnasium"],
    ["연결, 접속, 관련성", "connection"],
    ["감독받지 않는, 자율의", "unsupervised"],
    ["만료, 만기", "expiration"],
    ["순위", "ranking"],
    ["믿다", "believe"],
    ["계기판", "dashboard"],
    ["가설, 추정", "hypothesis"],
    ["속 / 중심부, 핵심적인", "core"],
    ["게놈의", "genomic"],
    ["간신히, 가까스로 / 거의 ~아니게[없이]", "barely"],
    ["공화국", "republic"],
    ["어디에나 있는", "ubiquitous"],
    ["부러워하는", "envious"],
    ["세척하다 / 정화하다", "cleanse"],
    ["난장판, 큰 혼란", "shambles"],
    ["모으다, 조립하다", "assemble"],
    ["생존", "survival"],
    ["이행하다, 수행하다", "fulfill"],
    ["각각", "respectively"],
    ["아주 흔한", "commonplace"],
    ["암기하다", "memorize"],
    ["영향", "influence"],
    ["정렬, 라인업", "lineup"],
    ["신비롭게 하다 / 혼란스럽게 하다", "mystify"],
    ["동시에 일어나게", "synchronously"],
    ["주의를 기울이는", "attentive"],
    ["발생하다", "occur"],
    ["효율, 능률", "efficiency"],
    ["증명서", "certification"],
    ["레이저", "laser"],
    ["소독하다", "disinfect"],
    ["생태, 환경 / 생태학", "ecology"],
    ["일상적인, 보통의", "ordinary"],
    ["시작 / 학위 수여식", "commencement"],
    ["범죄의, 범죄자", "criminal"],
    ["약속하다, 약속", "promise"],
    ["계획, 진취성", "initiative"],
    ["오류를 검출하여 제거하다", "debug"],
    ["아픔, 고통", "pain"],
    ["힘이 들지 않는", "effortless"],
    ["형식, 구성 방식", "format"],
    ["즉각, 즉시", "instantly"],
    ["물건, 물질", "stuff"],
    ["다시 구성하다", "reframe"],
    ["주택", "housing"],
    ["필요 이상의 자격[경력]을 갖춘", "overqualified"],
  ];

  // =============================
  // 2. 공통 유틸
  // =============================
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // =============================
  // 3. 세트별 문제 객체 만들기
  // =============================

  // 3-1) 한국어 → 영어
  const allEng1 = korToEngPairs.map(([, eng]) => eng);
  const korToEngQuestions = korToEngPairs.map(([kor, eng]) => {
    let options = [eng];
    let wrong = allEng1.filter((e) => e !== eng);
    shuffle(wrong);
    options.push(...wrong.slice(0, 3));
    shuffle(options);
    return {
      type: "korToEng",
      title: kor,
      options,
      correctIndex: options.indexOf(eng),
      img: null,
    };
  });

  // 3-2) 영어 → 한국어
  const allKor2 = engToKorPairs.map(([, kor]) => kor);
  const engToKorQuestions = engToKorPairs.map(([eng, kor]) => {
    let options = [kor];
    let wrong = allKor2.filter((k) => k !== kor);
    shuffle(wrong);
    options.push(...wrong.slice(0, 3));
    shuffle(options);
    return {
      type: "engToKor",
      title: eng,
      options,
      correctIndex: options.indexOf(kor),
      img: null,
    };
  });

  // =============================
  // 4. 최종 문제 배열 (총 100문제)
  // 1~50 : 영어→한국어
  // 51~100: 한국어→영어
  // =============================
  const questions = [...engToKorQuestions, ...korToEngQuestions];

  // =============================
  // 5. 정답 테이블 동적 생성 (5문제씩 가로)
  // =============================
  const tbody = document.querySelector(".answer-table tbody");
  if (tbody) {
    tbody.innerHTML = "";
    const totalQuestions = questions.length; // 100
    const groupSize = 4;
    const groupCount = Math.ceil(totalQuestions / groupSize);

    for (let g = 0; g < groupCount; g++) {
      const start = g * groupSize + 1;

      const titleRow = document.createElement("tr");
      const titleLabelCell = document.createElement("td");
      titleLabelCell.textContent = "문제";
      titleRow.appendChild(titleLabelCell);

      const answerRow = document.createElement("tr");
      const answerLabelCell = document.createElement("td");
      answerLabelCell.textContent = "선택";
      answerRow.appendChild(answerLabelCell);

      for (let n = start; n < start + groupSize && n <= totalQuestions; n++) {
        const q = questions[n - 1];

        const titleTd = document.createElement("td");
        titleTd.id = "title-q" + n;
        titleTd.className = "question-title-cell";
        titleTd.textContent = q.title;
        titleRow.appendChild(titleTd);

        const answerTd = document.createElement("td");
        answerTd.id = "answer-q" + n;
        answerTd.className = "answer";
        answerRow.appendChild(answerTd);
      }

      tbody.appendChild(titleRow);
      tbody.appendChild(answerRow);
    }
  }

  // =============================
  // 6. 시험 상태 & DOM
  // =============================
  let currentQuestion = 0;
  let selectedIndex = null;

  const TIMER_DURATION = 20;
  let timeLeft = TIMER_DURATION;
  let countdownInterval = null;

  let correctCount = 0;
  const wrongList = [];

  const questionLabel = document.getElementById("questionLabel");
  const btn1 = document.querySelector(".one");
  const btn2 = document.querySelector(".two");
  const btn3 = document.querySelector(".three");
  const btn4 = document.querySelector(".four");
  //const btn5 = document.querySelector(".five");
  const buttons = [btn1, btn2, btn3, btn4];

  const timerSpan = document.getElementById("timer-sec");
  const imgTag = document.getElementById("questionImage"); // 있어도 되고 없어도 됨

  // =============================
  // 7. 타이머
  // =============================
  function updateTimerDisplay() {
    if (timerSpan) timerSpan.textContent = timeLeft;
  }

  function startTimer() {
    if (countdownInterval) clearInterval(countdownInterval);
    timeLeft = TIMER_DURATION;
    updateTimerDisplay();

    countdownInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();
      if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        handleTimeout();
      }
    }, 1000);
  }

  function handleTimeout() {
    if (currentQuestion >= questions.length) return;

    const questionNumber = currentQuestion + 1;
    const answerCell = document.getElementById("answer-q" + questionNumber);

    if (answerCell) {
      answerCell.textContent = "-";
      answerCell.setAttribute("value", "-");
      answerCell.classList.add("wrong-cell");
    }

    wrongList.push(questionNumber);
    currentQuestion++;

    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      finishExam();
    }
  }

  // =============================
  // 8. 시험 종료
  // =============================
  function finishExam() {
    if (countdownInterval) clearInterval(countdownInterval);

    const quizContainer = document.querySelector(".quiz-container");
    if (quizContainer) quizContainer.style.display = "none";

    const examOver = document.querySelector(".examOver");
    if (examOver) examOver.style.display = "block";
  }

  // =============================
  // 9. 문제 렌더링
  // =============================
  function renderQuestion() {
    const q = questions[currentQuestion];
    if (!q) return;

    selectedIndex = null;
    buttons.forEach((btn) => btn && btn.classList.remove("selected"));

    if (questionLabel) questionLabel.textContent = q.title;

    // 이 세트에서는 전부 이미지가 없으므로 항상 숨김
    if (imgTag) {
      imgTag.style.display = "none";
    }

    q.options.forEach((opt, idx) => {
      const btn = buttons[idx];
      if (btn) btn.textContent = idx + 1 + ". " + opt;
    });

    startTimer();
  }

  renderQuestion();

  // =============================
  // 10. 정답 확정 (Space)
  // =============================
  function handleAnswer(choiceIndex) {
    const q = questions[currentQuestion];
    if (!q) return;

    if (countdownInterval) clearInterval(countdownInterval);

    const selectedText = q.options[choiceIndex];
    const questionNumber = currentQuestion + 1;
    const answerCell = document.getElementById("answer-q" + questionNumber);

    if (answerCell) {
      answerCell.textContent = selectedText;
      answerCell.setAttribute("value", selectedText);
    }

    if (choiceIndex === q.correctIndex) {
      correctCount++;
    } else {
      wrongList.push(questionNumber);
      if (answerCell) answerCell.classList.add("wrong-cell");
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      finishExam();
    }
  }

  // =============================
  // 11. 키보드 입력 (1~5 / Space)
  // =============================
  const keyToIndex = { 1: 0, 2: 1, 3: 2, 4: 3 };

  document.addEventListener("keydown", function (event) {
    if (currentQuestion >= questions.length) return;

    if (event.code === "Space") {
      event.preventDefault();
      if (selectedIndex === null) {
        alert("먼저 1~4 중 하나를 선택하세요.");
        return;
      }
      handleAnswer(selectedIndex);
      return;
    }

    const choiceIndex = keyToIndex[event.key];
    if (choiceIndex !== undefined) {
      selectedIndex = choiceIndex;
      buttons.forEach((btn, idx) => {
        if (!btn) return;
        if (idx === choiceIndex) btn.classList.add("selected");
        else btn.classList.remove("selected");
      });
    } else {
      alert("⚠️ 경고: 허용되지 않은 키입니다!");
    }
  });

  // =============================
  // 12. 마우스 클릭 경고 (시험 중에만)
  // =============================
  document.addEventListener("click", function () {
    if (currentQuestion >= questions.length) return;
    alert("⚠️ 경고: 허용되지 않은 키입니다!");
  });

  // =============================
  // 13. 결과보기 버튼 (전역 함수)
  // =============================
  window.resultOk = function () {
    // 비밀번호 확인 (1234)
    const inputPwd = prompt("결과를 보려면 비밀번호를 입력하세요:");

    if (inputPwd === null) {
      alert("취소되었습니다.");
      return;
    }

    if (inputPwd !== "1234") {
      alert("비밀번호가 올바르지 않습니다!");
      return;
    }
    const examOver = document.querySelector(".examOver");
    if (examOver) examOver.style.display = "none";

    const answerPanel = document.querySelector(".answer-panel");
    if (answerPanel) answerPanel.style.display = "block";

    const resultName = document.getElementById("result-name");
    const resultCorrect = document.getElementById("result-correct");
    const resultTotal = document.getElementById("result-total");

    if (resultName) resultName.textContent = studentNameValue;
    if (resultCorrect) resultCorrect.textContent = correctCount;
    if (resultTotal) resultTotal.textContent = questions.length;

    const answerPanelEl = document.querySelector(".answer-panel");
    if (!answerPanelEl) return;

    // pdf 저장 (html2canvas + jsPDF 가 script 로 로드되어 있어야 함)
    setTimeout(() => {
      html2canvas(answerPanelEl).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

        const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        const dateStr = `${yyyy}${mm}${dd}`;
        const safeName = (studentNameValue || "이름없음").replace(/\s+/g, "_");

        pdf.save(`${dateStr}_${safeName}_결과.pdf`);
      });
    }, 500);
  };
};
