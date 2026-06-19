describe('롯데카드 카드신청 테스트', () => {

  before(async () => {
    await driver.activateApp('com.lcacApp');
    await driver.pause(3000);
  });

  it('1. 앱이 정상적으로 실행되어야 한다', async () => {
    const packageName = await driver.getCurrentPackage();
    console.log('현재 패키지:', packageName);
    expect(packageName).toContain('lcacApp');
  });

  it('2. 돋보기 아이콘 클릭 (카드 검색 화면으로 이동)', async () => {
    const searchBtn = await $('//androidx.compose.ui.platform.ComposeView[@resource-id="com.lcacApp:id/cv_main_header"]/android.view.View/android.view.View/android.view.View[5]');
    await searchBtn.click();
    await driver.pause(2000);
    console.log('돋보기 클릭 완료');
  });

  it('3. 검색창에 신용카드 입력', async () => {
    const searchInput = await $('//android.widget.EditText');
    await searchInput.click();
    await searchInput.setValue('신용카드');
    await driver.pause(2000);
    console.log('신용카드 입력 완료');
  });

});
