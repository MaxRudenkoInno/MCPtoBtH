// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Playwright tests for BehindTheHands.com
 * 
 * Tests cover:
 * - Homepage modules: Hero, How It Works, Devices, Features, Tutorials, User Guide Preview, Footer
 * - Support page: heading, message, contact email, response time
 * - Privacy Policy page: section headings, contact information
 * - Terms of Service page: section headings, contact information
 */

test.describe('BehindTheHands.com - Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.behindthehands.com/');
  });

  test('should display the correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Behinds the Hands/);
  });

  test('should display the Hero section with headline, description, and CTA', async ({ page }) => {
    // Hero headline
    const heroHeadline = page.getByRole('heading', {
      name: /Practice without a piano\. Play like you never could\./,
    });
    await expect(heroHeadline).toBeVisible();

    // Hero description
    const heroDescription = page.getByText(
      /A next-gen practice and analysis tool for pianists of all levels/
    );
    await expect(heroDescription).toBeVisible();

    // Hero CTA - "Get started for free" linking to Apple App Store
    const heroCta = page.getByRole('link', { name: /Get started for free/ });
    await expect(heroCta).toBeVisible();
    await expect(heroCta).toHaveAttribute(
      'href',
      expect.stringContaining('apple.com/app-store')
    );
  });

  test('should display the How It Works section', async ({ page }) => {
    const howItWorksHeading = page.getByRole('heading', {
      name: /That's how it works/,
    });
    await expect(howItWorksHeading).toBeVisible();

    const howItWorksDescription = page.getByText(
      /The app is a cross-device workstation for piano practice/
    );
    await expect(howItWorksDescription).toBeVisible();
  });

  test('should display the Devices section with CTA', async ({ page }) => {
    const devicesHeading = page.getByRole('heading', {
      name: /Practice anywhere\. On any device\./,
    });
    await expect(devicesHeading).toBeVisible();

    const devicesDescription = page.getByText(
      /From studio desk to café table/
    );
    await expect(devicesDescription).toBeVisible();

    // "Get the app" CTA linking to Apple App Store
    const getAppCta = page.getByRole('link', { name: /Get the app/ });
    await expect(getAppCta).toBeVisible();
    await expect(getAppCta).toHaveAttribute(
      'href',
      expect.stringContaining('apple.com/app-store')
    );
  });

  test('should display all five features in the Features section', async ({ page }) => {
    const featuresHeading = page.getByRole('heading', { name: /Features/ });
    await expect(featuresHeading).toBeVisible();

    // Each feature has a heading and description
    const featureHeadings = [
      'Seamless playback',
      'Full offline mode',
      'Advanced notation system',
      'Smart part reports',
      'Deep customization',
    ];

    for (const heading of featureHeadings) {
      const featureHeading = page.getByRole('heading', { name: heading });
      await expect(featureHeading).toBeVisible();
    }
  });

  test('should display the Tutorials section with YouTube videos', async ({ page }) => {
    const tutorialsHeading = page.getByRole('heading', {
      name: /Learn the app in minutes/,
    });
    await expect(tutorialsHeading).toBeVisible();

    // Tutorials description
    const tutorialsDescription = page.getByText(
      /these short videos show you exactly how to get the most out of the app/
    );
    await expect(tutorialsDescription).toBeVisible();

    // YouTube video links
    const introVideoLink = page.getByRole('link', {
      name: /Behind the Hands \/ Introduction/,
    });
    await expect(introVideoLink).toBeVisible();
    await expect(introVideoLink).toHaveAttribute(
      'href',
      expect.stringContaining('youtube.com/watch?v=1QidrCtiQoc')
    );

    const howItWorksVideoLink = page.getByRole('link', {
      name: /Behind the Hands \/ How it Works/,
    });
    await expect(howItWorksVideoLink).toBeVisible();
    await expect(howItWorksVideoLink).toHaveAttribute(
      'href',
      expect.stringContaining('youtube.com/watch?v=lmETvEFIRCQ')
    );
  });

  test('should display the User Guide Preview section with three tabs', async ({ page }) => {
    const userGuideHeading = page.getByRole('heading', {
      name: /Explore the BtH User Guide/,
    });
    await expect(userGuideHeading).toBeVisible();

    const userGuideDescription = page.getByText(
      /The User Guide is organized into three sections/
    );
    await expect(userGuideDescription).toBeVisible();

    // "Open full guide" CTA linking to /user-guide
    const openGuideCta = page.getByRole('link', { name: /Open full guide/ });
    await expect(openGuideCta).toBeVisible();
    await expect(openGuideCta).toHaveAttribute('href', '/user-guide');

    // Three guide category links
    const conceptualModelLink = page.getByRole('link', {
      name: 'Conceptual Model',
    });
    await expect(conceptualModelLink).toBeVisible();

    const macIpadLink = page.getByRole('link', { name: 'MacBooks & iPads' });
    await expect(macIpadLink).toBeVisible();

    const iphoneLink = page.getByRole('link', { name: 'iPhones' });
    await expect(iphoneLink).toBeVisible();
  });

  test('should display the footer with navigation, legal links, and contact', async ({ page }) => {
    const footer = page.locator('footer');

    // Navigation links in footer
    const footerNavLinks = [
      'How it works',
      'Supported platforms',
      'Features',
      'Tutorials',
      'User guide',
      'Support',
    ];

    for (const linkName of footerNavLinks) {
      const navLink = footer.getByRole('link', { name: linkName });
      await expect(navLink).toBeVisible();
    }

    // Legal links
    const privacyPolicyLink = footer.getByRole('link', {
      name: 'Privacy Policy',
    });
    await expect(privacyPolicyLink).toBeVisible();
    await expect(privacyPolicyLink).toHaveAttribute(
      'href',
      '/behind-the-hands-privacy-policy'
    );

    const termsOfServiceLink = footer.getByRole('link', {
      name: 'Terms of Service',
    });
    await expect(termsOfServiceLink).toBeVisible();
    await expect(termsOfServiceLink).toHaveAttribute(
      'href',
      '/behind-the-hands-terms-of-service'
    );

    // Contact email
    const contactEmail = footer.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(contactEmail).toBeVisible();
    await expect(contactEmail).toHaveAttribute(
      'href',
      'mailto:support@behindthehands.com'
    );

    // Copyright
    const copyright = footer.getByText(/© Behind the Hands, 2026/);
    await expect(copyright).toBeVisible();
  });
});

test.describe('BehindTheHands.com - Support Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.behindthehands.com/behind-the-hands-support');
  });

  test('should display the correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Support/);
  });

  test('should display the Support heading', async ({ page }) => {
    const supportHeading = page.getByRole('heading', { name: 'Support' });
    await expect(supportHeading).toBeVisible();
  });

  test('should display the thank you message and support description', async ({ page }) => {
    const thankYouHeading = page.getByRole('heading', {
      name: /Thank you for using BtH/,
    });
    await expect(thankYouHeading).toBeVisible();

    const supportDescription = page.getByText(
      /If you need assistance, have questions, or want to report an issue/
    );
    await expect(supportDescription).toBeVisible();

    // Response time message
    const responseTime = page.getByText(/We ususally respond within 2 days/);
    await expect(responseTime).toBeVisible();
  });

  test('should display the support email as a mailto link', async ({ page }) => {
    const supportEmail = page.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(supportEmail).toBeVisible();
    await expect(supportEmail).toHaveAttribute(
      'href',
      'mailto:support@behindthehands.com'
    );
  });

  test('should display the footer with navigation and legal links', async ({ page }) => {
    const footer = page.locator('footer');

    // Navigation links
    const footerNavLinks = [
      'How it works',
      'Supported platforms',
      'Features',
      'Tutorials',
      'User guide',
      'Support',
    ];

    for (const linkName of footerNavLinks) {
      const navLink = footer.getByRole('link', { name: linkName });
      await expect(navLink).toBeVisible();
    }

    // Legal links
    const privacyPolicyLink = footer.getByRole('link', {
      name: 'Privacy Policy',
    });
    await expect(privacyPolicyLink).toBeVisible();

    const termsOfServiceLink = footer.getByRole('link', {
      name: 'Terms of Service',
    });
    await expect(termsOfServiceLink).toBeVisible();

    // Contact email in footer
    const contactEmail = footer.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(contactEmail).toBeVisible();
  });
});

test.describe('BehindTheHands.com - Privacy Policy Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      'https://www.behindthehands.com/behind-the-hands-privacy-policy'
    );
  });

  test('should display the correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Privacy Policy/);
  });

  test('should display the Privacy Policy heading', async ({ page }) => {
    const privacyPolicyHeading = page.getByRole('heading', {
      name: 'Privacy Policy',
    });
    await expect(privacyPolicyHeading).toBeVisible();
  });

  test('should display all 17 section headings', async ({ page }) => {
    const sectionHeadings = [
      '1. Introduction',
      '2. Summary: Information Collected and Retention Periods',
      '3. Legal Basis for Processing (for EEA/UK/Swiss Users)',
      '4. Video Content',
      '5. Sources of Personal Information',
      '6. How We Use Personal Information',
      '7. Disclosures of Personal Information',
      '8. Cookies, SDKs & Advertising',
      '9. Your Privacy Choices & State Rights',
      '10. Your GDPR/UK Privacy Rights',
      '11. Data Retention',
      '12. Data Transfers',
      '13. Service Providers & Recipients',
      '14. Security',
      '15. Children’s Privacy',
      '16. Changes to this Policy',
      '17. Contact Information',
    ];

    for (const heading of sectionHeadings) {
      const sectionHeading = page.getByRole('heading', { name: heading });
      await expect(sectionHeading).toBeVisible();
    }
  });

  test('should display contact information in section 17', async ({ page }) => {
    // Privacy email link
    const privacyEmail = page.getByRole('link', {
      name: 'privacy@behindthehands.com',
    });
    await expect(privacyEmail).toBeVisible();
    await expect(privacyEmail).toHaveAttribute(
      'href',
      'mailto:privacy@behindthehands.com'
    );

    // Physical address
    const address = page.getByText(/Behind the Hands LLC/);
    await expect(address).toBeVisible();

    const streetAddress = page.getByText(/15 Appaloosa Lane/);
    await expect(streetAddress).toBeVisible();

    const cityStateZip = page.getByText(/South Hamilton, MA 01982/);
    await expect(cityStateZip).toBeVisible();
  });

  test('should display the footer with navigation and legal links', async ({ page }) => {
    const footer = page.locator('footer');

    // Navigation links
    const footerNavLinks = [
      'How it works',
      'Supported platforms',
      'Features',
      'Tutorials',
      'User guide',
      'Support',
    ];

    for (const linkName of footerNavLinks) {
      const navLink = footer.getByRole('link', { name: linkName });
      await expect(navLink).toBeVisible();
    }

    // Legal links
    const privacyPolicyLink = footer.getByRole('link', {
      name: 'Privacy Policy',
    });
    await expect(privacyPolicyLink).toBeVisible();

    const termsOfServiceLink = footer.getByRole('link', {
      name: 'Terms of Service',
    });
    await expect(termsOfServiceLink).toBeVisible();

    // Contact email in footer
    const contactEmail = footer.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(contactEmail).toBeVisible();
  });
});

test.describe('BehindTheHands.com - Terms of Service Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(
      'https://www.behindthehands.com/behind-the-hands-terms-of-service'
    );
  });

  test('should display the correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Terms of Service/);
  });

  test('should display the Terms of Service heading', async ({ page }) => {
    const tosHeading = page.getByRole('heading', {
      name: 'Terms of Service',
    });
    await expect(tosHeading).toBeVisible();
  });

  test('should display the introductory paragraph', async ({ page }) => {
    const intro = page.getByText(
      /These Terms of Service apply to all users of the Behind the Hands, LLC/
    );
    await expect(intro).toBeVisible();
  });

  test('should display all 11 section headings', async ({ page }) => {
    const sectionHeadings = [
      '1. Your Acceptance',
      '2. General Use of the Website — Permissions and Restrictions',
      '3. Your Use of Content',
      '4. Copyright Infringement Notification',
      '5. Third Party Websites',
      '6. Warranty Disclaimer',
      '7. LIMITATION OF LIABILITY',
      '8. Indemnity',
      '9. Ability to Accept Terms of Service',
      '10. Governing law; Jurisdiction',
      '11. Your Comments and Concerns',
    ];

    for (const heading of sectionHeadings) {
      const sectionHeading = page.getByRole('heading', { name: heading });
      await expect(sectionHeading).toBeVisible();
    }
  });

  test('should display the support email in section 11', async ({ page }) => {
    const supportEmail = page.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(supportEmail).toBeVisible();
    await expect(supportEmail).toHaveAttribute(
      'href',
      'mailto:support@behindthehands.com'
    );
  });

  test('should display the footer with navigation and legal links', async ({ page }) => {
    const footer = page.locator('footer');

    // Navigation links
    const footerNavLinks = [
      'How it works',
      'Supported platforms',
      'Features',
      'Tutorials',
      'User guide',
      'Support',
    ];

    for (const linkName of footerNavLinks) {
      const navLink = footer.getByRole('link', { name: linkName });
      await expect(navLink).toBeVisible();
    }

    // Legal links
    const privacyPolicyLink = footer.getByRole('link', {
      name: 'Privacy Policy',
    });
    await expect(privacyPolicyLink).toBeVisible();

    const termsOfServiceLink = footer.getByRole('link', {
      name: 'Terms of Service',
    });
    await expect(termsOfServiceLink).toBeVisible();

    // Contact email in footer
    const contactEmail = footer.getByRole('link', {
      name: 'support@behindthehands.com',
    });
    await expect(contactEmail).toBeVisible();
  });
});
