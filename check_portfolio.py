"""Exercise the portfolio locally or against the GitHub Pages deployment."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright


def check_page(page, url, width):
    page.set_default_timeout(8000)
    page.goto(url, timeout=45000)
    page.locator("#xperience .preview img").wait_for(state="attached")
    assert page.locator("article:visible").count() == 8
    assert page.locator("#necs2026").is_visible()
    assert page.locator("#field").is_hidden()
    assert not page.locator("#field a").count()
    assert page.evaluate("document.documentElement.scrollWidth") == width

    page.locator('.quick a[href="#xperience"]').click()
    page.locator("#xperience .preview img").wait_for(state="visible")
    hero = page.locator("#xperience .preview img")
    assert hero.is_visible()
    hero.scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('#xperience .preview img').complete && document.querySelector('#xperience .preview img').naturalWidth > 0")
    assert hero.evaluate("(image) => image.naturalWidth === 1330 && image.naturalHeight === 785")
    assert page.locator("#xperience .preview").get_attribute("href") == "https://xperiencecode.netlify.app/"
    assert not page.locator("#roles").count()

    page.locator("#shape").click()
    assert "02" in page.inner_text("#plate")
    page.locator("#trace summary").click()
    for checkpoint in ["2,042", "revision 2", "2,458", "queued"]:
        page.locator("#next").click()
        assert checkpoint in page.inner_text("#event")
    page.locator("#rates button").first.click()
    assert "98.4" in page.inner_text("#wait")
    for project_id in ["xperience", "stellaraero", "necs2026"]:
        assert not page.locator("#" + project_id + " details").count()
    gluco = page.locator("#glucoguard .preview img")
    gluco.scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('#glucoguard .preview img').complete && document.querySelector('#glucoguard .preview img').naturalWidth > 0")
    assert gluco.evaluate("(image) => image.naturalWidth === 960 && image.naturalHeight === 600")
    assert page.locator("#glucoguard .preview").get_attribute("href") == "https://glucoguard.netlify.app/"
    assert not page.locator("#threshold").count()

    page.locator("#more").click()
    assert page.locator("article:visible").count() == 18
    assert page.locator("article:focus").count() == 1
    page.evaluate("document.querySelectorAll('details').forEach(el => el.open = true)")
    assert page.evaluate("document.documentElement.scrollWidth") == width
    overflow = page.evaluate("""[...document.querySelectorAll('.model,.search,.camp,.chart')]
        .filter(el => el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2)
        .map(el => el.parentElement.id)""")
    assert not overflow, overflow
    for index, count in enumerate([8, 13, 8, 18]):
        page.locator("#filter button").nth(index).click()
        assert page.locator("article:visible").count() == count
    page.locator("#filter button").first.click()
    page.goto(url + "#wick")
    page.locator("#wick details[open]").wait_for()
    assert page.locator("#wick").is_visible()
    # Filtering a deep link must also change the URL on reload, Back and Forward.
    page.locator("#filter button").first.click()
    assert page.url.endswith("#projects")
    page.reload()
    assert page.locator("#wick").is_hidden()
    page.go_back()
    page.locator("#wick:visible").wait_for()
    page.go_forward()
    page.locator("#wick").wait_for(state="hidden")
    for key, count in [("engineering", 13), ("design", 8), ("all-projects", 18)]:
        page.locator("#" + key).click()
        page.reload()
        page.locator("#" + key + '[aria-pressed="true"]').wait_for()
        assert page.locator("article:visible").count() == count


if __name__ == "__main__":
    local = Path(__file__).resolve().with_name("index.html").as_uri()
    target = sys.argv[1] if len(sys.argv) > 1 else local
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        for width in [320, 375, 390, 768, 1024, 1200, 1366, 1440]:
            page = browser.new_page(viewport={"width": width, "height": 810}, reduced_motion="reduce")
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            check_page(page, target, width)
            page.close()
            assert not errors, errors
            print(f"{width}px passed", flush=True)
        browser.close()
