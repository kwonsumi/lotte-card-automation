import { test, describe } from 'node:test';
import { useDriver } from '../../base.js';

describe('롯데카드 카드신청 테스트', () => {
  const { ctx, captureFailure } = useDriver();

  test('1. 앱이 정상적으로 실행되어야 한다', async (t) => {
    try {
      const packageName = await ctx.driver.getCurrentPackage();
      console.log('현재 패키지:', packageName);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('2. 돋보기 아이콘 클릭', async (t) => {
    try {
      await ctx.driver.$('//androidx.compose.ui.platform.ComposeView[@resource-id="com.lcacApp:id/cv_main_header"]/android.view.View/android.view.View/android.view.View[5]').click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('3. 검색창에 신용카드 입력', async (t) => {
    try {
      const searchInput = await ctx.driver.$('//android.widget.EditText');
      await searchInput.click();
      await searchInput.setValue('신용카드');
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('4. 검색 결과 클릭', async (t) => {
    try {
      await ctx.driver.$('//android.view.View[@resource-id="loca-app"]/android.view.View[2]/android.view.View/android.view.View/android.view.View/android.widget.Image[2]').click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('5. 신용카드 텍스트 클릭', async (t) => {
    try {
      await ctx.driver.$('//android.widget.TextView[@text="신용카드"]').click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('6. 디지로카 City Edition 카드 클릭', async (t) => {
    try {
      await ctx.driver.$('//android.widget.Button[@text="내멋대로 내맘대로 카드라이프 디지로카 City Edition"]').click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('7. 디지로카 Las Vegas 카드 클릭', async (t) => {
    try {
      const cardBtn = await ctx.driver.$('//android.widget.Button[@text="크게 쓰면 할인율이 배가 되는 디지로카 Las Vegas 국내외 가맹점 최대 2% 할인 ※ 최대 10만원 할인 가능 무이자 할부 2~3개월"]');
      await cardBtn.scrollIntoView();
      await cardBtn.click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });

  test('8. 카드 신청 버튼 클릭', async (t) => {
    try {
      await ctx.driver.$('//android.widget.Button[@text="카드 신청"]').click();
      await ctx.driver.pause(2000);
    } catch (err) {
      await captureFailure(t.name);
      throw err;
    }
  });
});
