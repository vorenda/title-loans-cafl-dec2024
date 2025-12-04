import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';

const BASE_URL = 'http://localhost:4200';
const SCREENSHOT_DIR = '/tmp/title-loans-screenshots';

// Create screenshot directory
try {
  mkdirSync(SCREENSHOT_DIR, { recursive: true });
} catch (e) {}

const results = {
  timestamp: new Date().toISOString(),
  totalTests: 0,
  passed: 0,
  failed: 0,
  tests: []
};

function logTest(category, name, status, details) {
  const detailsStr = details || '';
  const test = { category, name, status, details: detailsStr };
  results.tests.push(test);
  results.totalTests++;
  if (status === 'PASS') results.passed++;
  else results.failed++;
  const detailsPart = detailsStr ? ' - ' + detailsStr : '';
  console.log('[' + status + '] ' + category + ': ' + name + detailsPart);
}

async function runTests() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  try {
    console.log('\n=== HOMEPAGE TESTS ===');
    
    const homeResponse = await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 30000 });
    const homeStatus = homeResponse.status();
    
    if (homeStatus === 200) {
      logTest('Homepage', 'Page loads with 200 status', 'PASS', 'Status: ' + homeStatus);
    } else {
      logTest('Homepage', 'Page loads with 200 status', 'FAIL', 'Status: ' + homeStatus);
    }

    await page.screenshot({ path: SCREENSHOT_DIR + '/01-homepage.png', fullPage: true });
    
    const bodyText = await page.textContent('body');
    if (bodyText.toLowerCase().includes('trust') || bodyText.toLowerCase().includes('licensed') || bodyText.toLowerCase().includes('secure')) {
      logTest('Homepage', 'Trust signals present', 'PASS', '');
    } else {
      logTest('Homepage', 'Trust signals present', 'FAIL', 'No trust-related keywords found');
    }

    const phoneLinks = await page.locator('a[href^="tel:"]').count();
    if (phoneLinks > 0) {
      logTest('Homepage', 'Click-to-call button present', 'PASS', 'Found ' + phoneLinks + ' phone links');
    } else {
      logTest('Homepage', 'Click-to-call button present', 'FAIL', 'No tel: links found');
    }

    console.log('\n=== SERVICES PAGE TESTS ===');
    
    const servicesResponse = await page.goto(BASE_URL + '/services', { waitUntil: 'networkidle', timeout: 30000 });
    if (servicesResponse.status() === 200) {
      logTest('Services', 'Services page loads', 'PASS', '');
    } else {
      logTest('Services', 'Services page loads', 'FAIL', 'Status: ' + servicesResponse.status());
    }
    
    await page.screenshot({ path: SCREENSHOT_DIR + '/02-services-list.png', fullPage: true });

    try {
      const carTitleLink = page.locator('a[href*="car-title-loans"]').first();
      const linkCount = await carTitleLink.count();
      
      if (linkCount > 0) {
        await carTitleLink.click();
        await page.waitForLoadState('networkidle', { timeout: 10000 });
        await page.screenshot({ path: SCREENSHOT_DIR + '/03-service-detail.png', fullPage: true });
        logTest('Services', 'Service detail page accessible', 'PASS', 'car-title-loans');
      } else {
        logTest('Services', 'Service detail page accessible', 'FAIL', 'car-title-loans link not found');
      }
    } catch (e) {
      logTest('Services', 'Service detail page accessible', 'FAIL', e.message);
    }

    console.log('\n=== STATE HUB TESTS ===');
    
    const caResponse = await page.goto(BASE_URL + '/locations/california', { waitUntil: 'networkidle', timeout: 30000 });
    if (caResponse.status() === 200) {
      logTest('State Hub', 'California state page loads', 'PASS', '');
      
      await page.screenshot({ path: SCREENSHOT_DIR + '/04-california-state.png', fullPage: true });
      
      const caText = await page.textContent('body');
      const hasDFPI = caText.includes('DFPI') || caText.toLowerCase().includes('department of financial protection');
      const hasAPR = caText.includes('30%') || caText.includes('APR');
      
      if (hasDFPI || hasAPR) {
        logTest('State Hub', 'California compliance info present', 'PASS', 'DFPI/APR mentioned');
      } else {
        logTest('State Hub', 'California compliance info present', 'FAIL', 'No DFPI or APR info found');
      }
    } else {
      logTest('State Hub', 'California state page loads', 'FAIL', 'Status: ' + caResponse.status());
      logTest('State Hub', 'California compliance info present', 'FAIL', 'Page did not load');
    }

    const flResponse = await page.goto(BASE_URL + '/locations/florida', { waitUntil: 'networkidle', timeout: 30000 });
    if (flResponse.status() === 200) {
      logTest('State Hub', 'Florida state page loads', 'PASS', '');
      
      await page.screenshot({ path: SCREENSHOT_DIR + '/05-florida-state.png', fullPage: true });
      
      const flText = await page.textContent('body');
      const hasOFR = flText.includes('OFR') || flText.toLowerCase().includes('office of financial regulation');
      const hasAPRInfo = flText.toLowerCase().includes('apr') || flText.toLowerCase().includes('rate');
      
      if (hasOFR || hasAPRInfo) {
        logTest('State Hub', 'Florida compliance info present', 'PASS', 'OFR/APR mentioned');
      } else {
        logTest('State Hub', 'Florida compliance info present', 'FAIL', 'No OFR or APR info found');
      }
    } else {
      logTest('State Hub', 'Florida state page loads', 'FAIL', 'Status: ' + flResponse.status());
      logTest('State Hub', 'Florida compliance info present', 'FAIL', 'Page did not load');
    }

    console.log('\n=== CITY PAGE TESTS ===');
    
    const laResponse = await page.goto(BASE_URL + '/locations/california/los-angeles', { waitUntil: 'networkidle', timeout: 30000 });
    if (laResponse.status() === 200) {
      logTest('City Pages', 'Los Angeles page loads', 'PASS', '');
      
      await page.screenshot({ path: SCREENSHOT_DIR + '/06-los-angeles.png', fullPage: true });
      
      const laText = await page.textContent('body');
      
      const hasLandmarks = laText.includes('Hollywood') || laText.includes('Griffith') || laText.includes('Downtown LA');
      logTest('City Pages', 'LA - Local landmarks mentioned', hasLandmarks ? 'PASS' : 'FAIL', 
        hasLandmarks ? 'Found landmark references' : 'No landmark references found');
      
      const hasHighways = laText.includes('I-405') || laText.includes('I-10') || laText.includes('Highway');
      logTest('City Pages', 'LA - Local highways mentioned', hasHighways ? 'PASS' : 'FAIL',
        hasHighways ? 'Found highway references' : 'No highway references found');
      
      const has213 = laText.includes('213') || laText.includes('310') || laText.includes('323');
      logTest('City Pages', 'LA - Local area code present', has213 ? 'PASS' : 'FAIL',
        has213 ? 'Found LA area code' : 'No LA area code found');
      
      const hasCompliance = laText.toLowerCase().includes('compliance') || laText.toLowerCase().includes('regulation') || laText.toLowerCase().includes('licensed');
      logTest('City Pages', 'LA - State compliance section present', hasCompliance ? 'PASS' : 'FAIL', '');
      
      const serviceMatches = laText.match(/title loan/gi) || [];
      const serviceCount = serviceMatches.length;
      logTest('City Pages', 'LA - ALL services shown (Anti-Doorway)', serviceCount > 1 ? 'PASS' : 'FAIL',
        'Found ' + serviceCount + ' service references');
    } else {
      logTest('City Pages', 'Los Angeles page loads', 'FAIL', 'Status: ' + laResponse.status());
    }

    const miamiResponse = await page.goto(BASE_URL + '/locations/florida/miami', { waitUntil: 'networkidle', timeout: 30000 });
    if (miamiResponse.status() === 200) {
      logTest('City Pages', 'Miami page loads', 'PASS', '');
      
      await page.screenshot({ path: SCREENSHOT_DIR + '/07-miami.png', fullPage: true });
      
      const miamiText = await page.textContent('body');
      
      const hasLandmarks = miamiText.includes('South Beach') || miamiText.includes('Brickell') || miamiText.includes('Wynwood');
      logTest('City Pages', 'Miami - Local landmarks mentioned', hasLandmarks ? 'PASS' : 'FAIL', '');
      
      const hasHighways = miamiText.includes('I-95') || miamiText.includes('Highway') || miamiText.includes('Turnpike');
      logTest('City Pages', 'Miami - Local highways mentioned', hasHighways ? 'PASS' : 'FAIL', '');
      
      const has305 = miamiText.includes('305') || miamiText.includes('786');
      logTest('City Pages', 'Miami - Local area code present', has305 ? 'PASS' : 'FAIL', '');
      
      const hasCompliance = miamiText.toLowerCase().includes('compliance') || miamiText.toLowerCase().includes('regulation');
      logTest('City Pages', 'Miami - State compliance section present', hasCompliance ? 'PASS' : 'FAIL', '');
      
      const serviceMatches = miamiText.match(/title loan/gi) || [];
      const serviceCount = serviceMatches.length;
      logTest('City Pages', 'Miami - ALL services shown (Anti-Doorway)', serviceCount > 1 ? 'PASS' : 'FAIL',
        'Found ' + serviceCount + ' service references');
    } else {
      logTest('City Pages', 'Miami page loads', 'FAIL', 'Status: ' + miamiResponse.status());
    }

    console.log('\n=== NAVIGATION TESTS ===');
    
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    
    try {
      const servicesLink = page.locator('a[href*="/services"]').first();
      if (await servicesLink.count() > 0) {
        await servicesLink.click();
        await page.waitForLoadState('networkidle', { timeout: 10000 });
        const url = page.url();
        if (url.includes('/services')) {
          logTest('Navigation', 'Homepage -> Services', 'PASS', '');
        } else {
          logTest('Navigation', 'Homepage -> Services', 'FAIL', 'Ended at: ' + url);
        }
      } else {
        logTest('Navigation', 'Homepage -> Services', 'FAIL', 'Services link not found');
      }

      const locationsLink = page.locator('a[href*="/locations"]').first();
      if (await locationsLink.count() > 0) {
        await locationsLink.click();
        await page.waitForLoadState('networkidle', { timeout: 10000 });
        const url = page.url();
        if (url.includes('/locations')) {
          logTest('Navigation', 'Services -> Locations', 'PASS', '');
        } else {
          logTest('Navigation', 'Services -> Locations', 'FAIL', 'Ended at: ' + url);
        }
      } else {
        logTest('Navigation', 'Services -> Locations', 'FAIL', 'Locations link not found');
      }
    } catch (e) {
      logTest('Navigation', 'Link navigation', 'FAIL', e.message);
    }

    console.log('\n=== 404 CHECK ===');
    const testUrls = [
      '/',
      '/services',
      '/locations/california',
      '/locations/florida',
      '/locations/california/los-angeles',
      '/locations/florida/miami'
    ];

    let no404Count = 0;
    for (const url of testUrls) {
      const response = await page.goto(BASE_URL + url, { waitUntil: 'networkidle', timeout: 30000 });
      if (response.status() !== 404) {
        no404Count++;
      }
    }

    if (no404Count === testUrls.length) {
      logTest('Navigation', 'No 404 errors found', 'PASS', 'All ' + testUrls.length + ' pages accessible');
    } else {
      logTest('Navigation', 'No 404 errors found', 'FAIL', (testUrls.length - no404Count) + ' pages returned 404');
    }

    console.log('\n=== YMYL COMPLIANCE TESTS ===');
    
    await page.goto(BASE_URL + '/locations/california/los-angeles', { waitUntil: 'networkidle' });
    const cityPageText = await page.textContent('body');
    
    const hasDisclaimer = cityPageText.toLowerCase().includes('disclaimer') || 
                         cityPageText.toLowerCase().includes('regulation') ||
                         cityPageText.toLowerCase().includes('licensed');
    logTest('YMYL Compliance', 'Disclaimer/compliance on city pages', hasDisclaimer ? 'PASS' : 'FAIL', '');

    await page.goto(BASE_URL + '/locations/california', { waitUntil: 'networkidle' });
    const statePageText = await page.textContent('body');
    
    const hasStateRegs = statePageText.toLowerCase().includes('regulation') ||
                        statePageText.toLowerCase().includes('law') ||
                        statePageText.toLowerCase().includes('department');
    logTest('YMYL Compliance', 'State regulations mentioned', hasStateRegs ? 'PASS' : 'FAIL', '');

    console.log('\n=== CONSOLE ERRORS CHECK ===');
    
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    if (errors.length === 0) {
      logTest('Console', 'No console errors', 'PASS', '');
    } else {
      logTest('Console', 'No console errors', 'FAIL', 'Found ' + errors.length + ' errors');
    }

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.screenshot({ path: SCREENSHOT_DIR + '/08-final-homepage.png', fullPage: true });

  } catch (error) {
    console.error('Test execution error:', error);
    logTest('System', 'Test execution', 'FAIL', error.message);
  } finally {
    await browser.close();
  }

  console.log('\n\n========================================');
  console.log('         TEST RESULTS SUMMARY');
  console.log('========================================');
  console.log('Total Tests: ' + results.totalTests);
  console.log('Passed: ' + results.passed + ' ✓');
  console.log('Failed: ' + results.failed + ' ✗');
  console.log('Success Rate: ' + ((results.passed / results.totalTests) * 100).toFixed(1) + '%');
  console.log('========================================\n');

  writeFileSync('/tmp/test-results.json', JSON.stringify(results, null, 2));
  console.log('Detailed results saved to: /tmp/test-results.json');
  console.log('Screenshots saved to: ' + SCREENSHOT_DIR + '/');

  process.exit(results.failed > 0 ? 1 : 0);
}

runTests().catch(console.error);
