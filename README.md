# QT - Diary

브라우저의 localStorage에만 저장되는 **개인용 QT & 일기 웹앱**입니다.  
서버/데이터베이스 없이 이 PC 안에서만 동작합니다.

## 실행 방법

1. 이 폴더(`QTDiary`)를 연 상태에서
2. `index.html` 파일을 더블클릭해서 브라우저(Chrome 권장)로 엽니다.
3. 또는 Node.js가 있다면 터미널에서 `npm start` 로 간단한 정적 서버를 띄운 뒤 `http://localhost:3000`(serve가 알려주는 주소)을 엽니다.

## Vercel 배포 방법 (GitHub 기준)

1. GitHub에 새 리포지토리를 만들고, 이 폴더(`QTDiary`) 안의 파일들을 모두 커밋/푸시합니다.
2. Vercel 대시보드에서 **New Project** → 방금 만든 GitHub 리포지토리를 선택합니다.
3. 설정:
   - **Framework Preset**: `Other`
   - **Build Command**: 비워두기 (직접 빌드 없음, 정적 파일 그대로 사용)
   - **Output Directory**: `.` (루트 그대로)
4. `vercel.json` 파일이 이미 포함되어 있으므로 별도 설정 없이 자동으로 정적 사이트로 배포됩니다.
5. 배포 후 제공되는 주소(예: `https://qt-diary.vercel.app`)로 접속하면, localStorage를 사용하는 동일한 앱이 동작합니다.

## 기능

- **왼쪽: 오늘의 QT**
  - 제목
  - 본문
  - 문단 나누기
  - 말씀 묵상
  - 오늘의 기도
- **오른쪽: 오늘의 일기**
  - 날짜(자동/선택)
  - 날씨(선택)
  - 중요한 일정
  - 오늘의 일기
  - 감사기도
- **저장 방식**
  - `localStorage`에 날짜별로 저장
  - 날짜를 바꾸면 해당 날짜의 기록을 불러옴
  - JSON 파일로 **내보내기/불러오기** 지원 (백업/복원용)

