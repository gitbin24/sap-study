const PAGES = [
  {
    group: "기초 문법",
    items: [
      { path: "practice/", title: "ABAP 연습장", desc: "코드를 쓰고 바로 실행해 보는 학습용 해석기. 변수, 조건문, 반복문, SELECT, FORM까지 16개 예제가 있다." },
      { path: "checkpoint/", title: "ABAP 체크포인트 연습", desc: "변수 선언, LIKE, DO/WHILE/CASE, 구조체, SELECT SINGLE, 배열 페치, SELECT-OPTIONS까지 7개 체크포인트를 연습한다." },
      { path: "algorithm/", title: "ABAP 알고리즘 연습", desc: "문제를 읽고 직접 짜서 채점해 보는 10문제. 합계, 소수, 정렬, 빈도수 세기 등을 다룬다." }
    ]
  },
  {
    group: "SELECT와 Internal Table",
    items: [
      { path: "select/", title: "ABAP SELECT 연습", desc: "SELECT SINGLE로 한 줄 읽기부터 INTO TABLE(배열 페치)과 LOOP 출력까지 6문제. SCARR, SFLIGHT 테이블을 쓴다." },
      { path: "itab-edit/", title: "인터널 테이블 편집", desc: "APPEND, INSERT, MODIFY, DELETE, SORT 대표 문장을 익히고 SFLIGHT 데이터로 6문제를 풀어 채점해 본다." },
      { path: "sql-join-agg/", title: "SQL JOIN·집계 연습", desc: "INNER JOIN부터 COUNT, SUM, GROUP BY, HAVING까지 13문제. 단계별 힌트를 보며 직접 짜서 채점한다." }
    ]
  },
  {
    group: "실행 순서와 화면",
    items: [
      { path: "event-block/", title: "이벤트 블록 실행 순서", desc: "Executable Program의 INITIALIZATION부터 AT LINE-SELECTION까지 각 블록이 맡는 역할을 보여 준다." },
      { path: "module-pool/", title: "PBO · PAI 따라가기", desc: "ALV 실습 코드(ZPRG11_113)를 F8로 실행했을 때 선택 화면부터 화면 0100의 PBO와 PAI까지 도는 순서를 코드 줄로 따라간다." }
    ]
  },
  {
    group: "ALV",
    items: [
      { path: "alv-concepts/", title: "ALV 개념 정리", desc: "Class와 객체, 메서드, Container와 Grid부터 Field Catalog, Layout, Variant, 셀 색, 이벤트까지 정리한다." }
    ]
  },
  {
    group: "과제 자료 (Word 파일)",
    items: [
      { path: "guide/HW-3A_assignment_with_hints.docx", title: "HW-3A 과제 + 힌트", desc: "과제 원문에 힌트 박스를 넣고 뒤쪽에 부록을 붙인 파일.", download: true },
      { path: "guide/HW-3A_guideline.docx", title: "HW-3A 가이드", desc: "가이드만 따로 모은 파일.", download: true }
    ]
  }
];
