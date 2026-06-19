# 롯데카드 앱 자동화

## 환경 요구사항
- Node.js 18+
- Appium 3.x
- Android ADB
- Java 17

## 설치
npm install

## 실행
터미널 1 - Appium 서버 실행:
appium

터미널 2 - 테스트 실행:
npx wdio run wdio.conf.ts

## 테스트 시나리오
1. 앱 실행 확인
2. 돋보기 아이콘 클릭
3. 신용카드 검색
4. 검색 결과 클릭
