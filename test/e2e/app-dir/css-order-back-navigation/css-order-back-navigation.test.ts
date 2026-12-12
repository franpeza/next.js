import { nextTestSetup } from 'e2e-utils'
import { retry } from 'next-test-utils'

const BASE = 'rgb(255, 0, 0)'
const OVERRIDE = 'rgb(0, 128, 0)'

describe('css-order-back-navigation', () => {
  const { next } = nextTestSetup({
    files: __dirname,
  })

  describe.each(['server', 'client'])('%s components', (kind) => {
    async function expectColor(browser, selector: string, color: string) {
      await retry(async () => {
        expect(
          await browser.elementByCss(selector).getComputedCss('color')
        ).toBe(color)
      })
    }

    it('should keep the override when returning to a page with the back button', async () => {
      const browser = await next.browser(`/${kind}/home`)
      await expectColor(browser, '#home', OVERRIDE)
      await browser.elementByCss(`a[href="/${kind}/catalog"]`).click()
      await expectColor(browser, '#catalog', BASE)
      await browser.back()
      await expectColor(browser, '#home', OVERRIDE)
    })

    it('should keep the override when returning to a page with a link', async () => {
      const browser = await next.browser(`/${kind}/home`)
      await expectColor(browser, '#home', OVERRIDE)
      await browser.elementByCss(`a[href="/${kind}/catalog"]`).click()
      await expectColor(browser, '#catalog', BASE)
      await browser.elementByCss(`a[href="/${kind}/home"]`).click()
      await expectColor(browser, '#home', OVERRIDE)
    })
  })
})
