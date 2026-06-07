class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postalCode = page.locator('#postal-code');

    this.continueBtn = page.locator('#continue');
    this.finishBtn = page.locator('#finish');

    this.totalLabel = page.locator('.summary_total_label');
    this.successMsg = page.locator('.complete-header');
  }

  async fillInfo(first, last, zip) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueBtn.click();
  }

  async finishOrder() {
    await this.finishBtn.click();
  }
}

module.exports = { CheckoutPage };