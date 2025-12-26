window.onload = function () {
  // -----------------------------
  // 0. 학생 이름 (결과에서 사용)
  // -----------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const studentNameValue = urlParams.get("studentName") || "이름 정보 없음";

  // ===============================
  // 1. 공통: 배열 섞기 함수
  // ===============================
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ----------------------------------------------------
  // 1유형 영어 → 한국어 뜻 고르기 (1~80)
  // ----------------------------------------------------
  const engToKorPairs = [
    ["capture", "포획하다, 포획, 생포"],
    ["belief", "신념, 확신"],
    ["environment", "환경"],
    ["breathe", "호흡하다"],
    ["amusement", "오락, 놀이, 재미, 우스움"],
    ["astronomy", "천문학"],
    ["direct", "직접적인"],
    ["idle", "가동되지 않는/게으른"],
    ["determine", "알아내다, 밝히다 / 결정하다"],
    ["mechanic", "정비공"],
    ["defeat", "패배, 패배시키다"],
    ["bud", "싹, 꽃봉오리, 싹을 틔우다"],
    ["honor", "명예, 영예"],
    ["mostly", "주로"],
    ["click", "클릭하다"],
    ["major", "주요한, 중대한"],
    ["college", "(전문)대학"],
    ["cell phone", "휴대폰"],
    ["pulse", "맥박"],
    ["chemical", "화학의, 화학적인, 화학 물질"],
    ["shoot", "영화[사진]촬영, (총 등을) 쏘다"],
    ["mister", "~씨(남자)"],
    ["wool", "털, 털실/모직"],
    ["flash", "비치다, 비추다, 섬광, 번쩍임"],
    ["robotic", "로봇 같은"],
    ["peacock", "공작"],
    ["critic", "비평가"],
    ["syndrome", "증후군"],
    ["labor", "노동, 근로, 노동의"],
    ["roar", "으르렁거리다, 굉음을 내다, 으르렁거림"],
    ["foreign", "외국의, 대외의"],
    ["born", "태생[출신]의"],
    ["alive", "살아 있는"],
    ["statistics", "통계, 통계학"],
    ["ballpoint", "볼펜"],
    ["failure", "실패"],
    ["up to date", "현대식의 / 최신의"],
    ["marathon", "마라톤"],
    ["method", "방법, 체계성"],
    ["symphony", "교향곡, 심포니"],
    ["register", "등록하다"],
    ["Hollywood", "할리우드"],
    ["instructor", "강사, 교사"],
    ["society", "사회, 집단"],
    ["circular", "원형의, 둥근 / 순회하는"],
    ["respectively", "각각"],
    ["independence", "독립"],
    ["ingredient", "재료[성분] / 구성 요소"],
    ["visa", "비자"],
    ["while", "~하는 동안, 잠깐, 잠시, 동안"],
    ["horn", "뿔"],
    ["correct", "맞는, 정확한"],
    ["celebrate", "기념하다, 축하하다"],
    ["pray", "기도하다"],
    ["lick", "핥다"],
    ["inconvenience", "불편"],
    ["regret", "후회하다, 후회"],
    ["gum", "껌, 잇몸, 고무신"],
    ["disappearance", "실종"],
    ["activist", "운동가, 활동가"],
    ["refreshing", "신선한, 상쾌하게 하는"],
    ["indoor", "실내의"],
    ["exclude", "제외[배제]하다"],
    ["voyage", "여행"],
    ["uneasy", "불안한, 우려되는"],
    ["version", "~판[형태]"],
    ["artist", "화가, 예술가, 아티스트"],
    ["permission", "허락"],
    ["container", "그릇, 용기"],
    ["educational", "교육적인"],
    ["seed", "씨앗"],
    ["carol", "크리스마스 캐럴"],
    ["promise", "약속하다, 약속"],
    ["negative", "부정적인"],
    ["coconut", "코코넛"],
    ["legend", "전설"],
    ["downright", "순전한, 완전한"],
    ["interior", "내부"],
    ["program", "프로그램"],
    ["ocean", "대양, 바다"],
  ];

  const allKor2 = engToKorPairs.map(([, kor]) => kor);

  const type2Questions = engToKorPairs.map(([eng, kor]) => {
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

  // ----------------------------------------------------
  // 2유형 한국어 → 영어 고르기 (51~100)
  // ----------------------------------------------------
  const korToEngPairs = [
    ["난방기", "heater"],
    ["행동하다", "behave"],
    ["널리, 대단히", "widely"],
    ["(가정용) 기기", "appliance"],
    ["여행, 여행하다", "journey"],
    ["문장", "sentence"],
    ["튀다", "bounce"],
    ["울림, 메아리", "echo"],
    ["실험, 실험을 하다", "experiment"],
    ["재미있는, 흥미로운", "interesting"],
    ["(음식 등을)삼키다", "swallow"],
    ["지식", "knowledge"],
    ["최고위자[장], 주된, 최고(위)의", "chief"],
    ["기념비, 추모의", "memorial"],
    ["낙하산", "parachute"],
    ["렌즈", "lens"],
    ["카니발, 축제", "carnival"],
    ["새끼 고양이", "kitten"],
    ["각각의, 몇의", "several"],
    ["추정하다", "assume"],
    ["초상화, 묘사", "portrait"],
    ["침대 옆", "bedside"],
    ["그림 그리는 붓", "paintbrush"],
    ["육체노동의/수동의", "manual"],
    ["결혼하다", "marry"],
    ["(어깨를) 으쓱하다", "shrug"],
    ["상[모습]/반영", "reflection"],
    ["벌새", "hummingbird"],
    ["머핀", "muffin"],
    ["수확, 수확하다", "harvest"],
    ["끈, 코드", "cord"],
    ["전 세계적인", "worldwide"],
    ["탐사, 탐험", "exploration"],
    ["설명하다", "explain"],
    ["온혈의", "warm-blooded"],
    ["종합적인, 전반적으로", "overall"],
    ["미가공의/대충의", "crude"],
    ["소설, 허구", "fiction"],
    ["방앗간, 공장", "mill"],
    ["~까지(줄곧), (~할 때)까지", "till"],
    ["십대의", "teenage"],
    ["뛰어난", "outstanding"],
    ["블루베리", "blueberry"],
    ["전 세계적인", "global"],
    ["기록물, 다큐멘터리", "documentary"],
    ["헐거워진, 풀린", "loose"],
    ["들어 올리다, 승강기", "lift"],
    ["~에, ~을", "upon"],
    ["퍼지(연한 사탕), 얼버무리다", "fudge"],
    ["포함하다", "include"],
    ["햇빛, 햇살", "sunlight"],
    ["영화, 촬영하다", "film"],
    ["석탄", "coal"],
    ["강철, 철강업", "steel"],
    ["의료의, 의학의", "medical"],
    ["직업, 경력", "career"],
    ["텔레비전", "television"],
    ["여유가 되다", "afford"],
    ["능력, 재능", "ability"],
    ["중단, 멈추다, 서다", "halt"],
    ["퀴즈", "quiz"],
    ["강수, 강수량", "precipitation"],
    ["크롬(화학 원소)", "chromium"],
    ["~할 용기가 있다 / 감히 ~하다", "dare"],
    ["나뭇가지, 분점, 지사", "branch"],
    ["쓰레기, (쓰레기 등을) 버리다", "litter"],
    ["연장자, 고위의", "senior"],
    ["~의 밑에", "underneath"],
    ["자동차", "auto"],
    ["화산", "volcano"],
    ["확인하다, 찾다", "identify"],
    ["맞춤법", "spelling"],
    ["로커, 사물함", "locker"],
    ["충고/신호", "pointer"],
    ["응시하다(바라보다), 응시, 시선", "gaze"],
    ["불행한", "unlucky"],
    ["발을 끌며 걷다/섞다", "shuffle"],
    ["변장하다", "disguise"],
    ["전자 우편", "email"],
    ["상자", "crate"],
  ];

  const allEng1 = korToEngPairs.map(([, eng]) => eng);

  const type1Questions = korToEngPairs.map(([kor, eng]) => {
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

  // ===============================
  // 5. 최종 questions 배열 (1~100)
  // ===============================
  const questions = [
    ...type2Questions, // 1~50
    ...type1Questions, // 51~100
  ];

  // 이제 questions를 기존 시험 로직에서 그대로 사용하면 됩니다.
  // 예) questions[currentQuestion].title / options / correctIndex …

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
