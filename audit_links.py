import subprocess
import concurrent.futures

urls = [
    "https://www.nimh.nih.gov/",
    "https://www.mhanational.org/",
    "https://www.samhsa.gov/find-help/national-helpline",
    "https://www.helpguide.org/articles/relationships-communication/effective-communication.htm",
    "https://www.verywellmind.com/",
    "https://www.psychologytoday.com/",
    "https://www.headspace.com/",
    "https://www.ted.com/topics/motivation",
    "https://www.mindful.org/",
    "https://woebothealth.com/",
    "https://www.wysa.io/",
    "https://chatgpt.com/",
    "https://www.newharbinger.com/9781684034833/the-anxiety-and-phobia-workbook/",
    "https://feelinggood.com/books/",
    "https://www.sleepdiplomat.com/book",
    "https://jamesclear.com/atomic-habits",
    "https://drjud.com/unwinding-anxiety-book/",
    "https://lorigottlieb.com/books/maybe-you-should-talk-to-someone/",
    "https://www.penguinrandomhouse.com/books/206380/the-body-keeps-the-score-by-bessel-van-der-kolk-md/",
    "https://johannhari.com/lost-connections/",
    "https://brenebrown.com/book/the-gifts-of-imperfection/",
    "https://calnewport.com/writing/",
    "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health",
    "https://jedfoundation.org/mental-health-resource-center/",
    "https://www.activeminds.org/about-mental-health/",
    "https://www.cdc.gov/sleep/about/index.html",
    "https://greatergood.berkeley.edu/",
    "https://www.nhs.uk/every-mind-matters/",
    "https://www.anxietycanada.com/learn-about-anxiety/anxiety-101/",
    "https://www.apa.org/topics/stress",
    "https://www.nami.org/Your-Journey/Kids-Teens-and-Young-Adults/Young-Adults",
    "https://www.sleepfoundation.org/sleep-hygiene",
    "https://www.pushkin.fm/podcasts/the-happiness-lab-with-dr-laurie-santos",
    "https://www.tenpercent.com/podcast",
    "https://www.theanxietycoachespodcast.com/",
    "https://therapyforblackgirls.com/podcast/",
    "https://www.hubermanlab.com/",
    "https://sleepy.fm/",
    "https://www.apmpodcasts.org/thwod/",
    "https://brenebrown.com/podcast/unlocking-us/",
    "https://www.alieward.com/ologies",
    "https://meditativestory.com/",
    "https://insighttimer.com/",
    "https://www.calm.com/",
    "https://finchcare.com/",
    "https://daylio.net/",
    "https://www.anxietycanada.com/resources/mindshift-cbt/",
    "https://www.forestapp.cc/",
    "https://www.counseling.ucla.edu/",
    "https://vaden.stanford.edu/caps",
    "https://caps.umich.edu/",
    "https://www.nyu.edu/students/health-and-wellness.html",
    "https://uhs.berkeley.edu/caps",
    "https://cmhc.utexas.edu/",
    "https://counseling.ufl.edu/",
    "https://www.bu.edu/shs/behavioral-medicine/",
    "https://www.activeminds.org/about-mental-health/be-there/find-help-now/",
    "https://jedfoundation.org/",
    "https://www.activeminds.org/",
    "https://www.stevefund.org/",
    "https://autisticadvocacy.org/",
    "https://www.understood.org/",
    "https://embrace-autism.com/",
    "https://adaa.org/",
    "https://learningcenter.unc.edu/tips-and-tools/",
    "https://ggie.berkeley.edu/",
    "https://www.activeminds.org/programs/chapter-network/",
    "https://www.mentalhealthfirstaid.org/",
    "https://www.nami.org/volunteer/",
    "https://jedfoundation.org/students/",
    "https://www.youtube.com/embed/v-t1Z5-oPtU",
    "https://img.youtube.com/vi/v-t1Z5-oPtU/maxresdefault.jpg",
    "https://www.youtube.com/embed/iCvmsMzlF7o",
    "https://img.youtube.com/vi/iCvmsMzlF7o/maxresdefault.jpg",
    "https://www.youtube.com/embed/Hu4Yvq-g7_Y",
    "https://img.youtube.com/vi/Hu4Yvq-g7_Y/maxresdefault.jpg",
    "https://www.youtube.com/embed/LiMNSJtk1js",
    "https://img.youtube.com/vi/LiMNSJtk1js/maxresdefault.jpg",
    "https://www.youtube.com/embed/F2hc2FLOdhI",
    "https://img.youtube.com/vi/F2hc2FLOdhI/maxresdefault.jpg",
    "https://www.youtube.com/embed/RcGyVTAoXEU",
    "https://img.youtube.com/vi/RcGyVTAoXEU/maxresdefault.jpg"
]

def check_url(url):
    try:
        # Use curl to check if the URL is accessible. -L follows redirects, -I gets header only.
        # Some sites block HEAD requests, so we might need a simple GET or just check return code.
        # But -I is faster.
        result = subprocess.run(
            ["curl", "-s", "-o", "/dev/null", "-w", "%{http_code}", "-L", "--max-time", "10", "-A", "Mozilla/5.0", url],
            capture_output=True,
            text=True
        )
        code = result.stdout.strip()
        return url, code
    except Exception as e:
        return url, str(e)

print("Starting link audit...")
with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
    results = list(executor.map(check_url, urls))

failures = []
for url, code in results:
    if code != "200":
        # Check for other acceptable codes like 30x (though -L should handle it)
        # or some sites that might return 403 to crawlers but work in browser.
        failures.append((url, code))
        print(f"FAILED: {url} (Code: {code})")
    else:
        print(f"SUCCESS: {url}")

print(f"\nAudit complete. Found {len(failures)} potential issues.")
