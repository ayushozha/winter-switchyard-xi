from playwright.sync_api import expect

def run(p,narrow,snap,out):
    el=p.locator
    click=lambda q: el(q).click()
    def still(key):
        p.evaluate("window.scrollTo(0,0)")
        snap(key)
    expect(el('#num')).to_have_text('12 / 12')
    still('step1')
    click('#switch')
    expect(el('#num')).to_have_text('4 / 12')
    still('step2')
    click('#inside')
    expect(el('#num')).to_have_text('4 / 12')
    still('step3')
    with p.expect_download() as transfer:
        click('#download')
    assert transfer.value.suggested_filename=='switchyard-xi.json'
