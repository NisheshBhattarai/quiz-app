// Each scenario is either a "scam" (phishing) or "legit" email.
// `body` supports inline markers: [FLAG:id]text[/FLAG] — hoverable red flags.
// When rendered, flags show tooltips explaining the red flag.

export const SCENARIOS = [
  {
    id: 1,
    title: 'Fake Bank Security Alert',
    category: 'Banking Scam',
    difficulty: 'Easy',
    emoji: '🏦',
    isPhishing: true,
    tagline: 'Scammers love to impersonate your bank with fake "urgent" alerts.',
    email: {
      from: 'Chase Security Team',
      fromAddress: 'security-alert@chase-verify-secure.com',
      to: 'you@example.com',
      subject: '⚠️ URGENT: Unusual Activity Detected on Your Account',
      date: 'Today, 3:47 AM',
      senderBadge: 'External',
      body: [
        {
          text: 'Dear [FLAG:greeting]Valued Customer[/FLAG],',
        },
        {
          text: 'We have detected [FLAG:scare]unusual login activity on your account from Lagos, Nigeria[/FLAG]. For your protection, we have temporarily restricted access to your account.',
        },
        {
          text: 'You must [FLAG:urgency]verify your identity within the next 24 hours or your account will be permanently suspended[/FLAG].',
        },
        {
          text: 'Click the button below to restore full access:',
        },
        {
          text: '[FLAG:link]→ Secure My Account Now ←[/FLAG]',
          style: 'button',
        },
        {
          text: 'If you do not verify, we will be forced to close your account and you will lose access to all funds.',
        },
        {
          text: 'Sincerely,\nChase Security Department',
          style: 'signature',
        },
      ],
      flags: {
        greeting: {
          title: 'Generic Greeting',
          detail: 'Your real bank knows your name. "Valued Customer" or "Dear User" is a tell-tale sign of a mass phishing email.',
        },
        scare: {
          title: 'Scare Tactic',
          detail: 'Scammers invent a scary scenario (foreign login, stolen identity) to panic you into acting without thinking.',
        },
        urgency: {
          title: 'Artificial Urgency',
          detail: '"Within 24 hours" or "immediately" is a pressure tactic. Real banks give you reasonable time and never threaten permanent closure via email.',
        },
        link: {
          title: 'Suspicious Link',
          detail: 'Big colorful "verify now" buttons hide the real URL. Hover (or long-press) to reveal the link — it rarely matches the real domain.',
        },
      },
      sender: {
        title: 'Spoofed Domain',
        detail: 'Chase\'s real domain is chase.com, not chase-verify-secure.com. Attackers add trusted-sounding words around the brand name.',
      },
    },
    tips: [
      'Hover over links before clicking — the status bar shows the real destination.',
      'Visit your bank by typing the address yourself instead of using links from email.',
      'Banks will NEVER ask for your password, PIN, or full SSN via email.',
    ],
  },

  {
    id: 2,
    title: 'Lottery / Prize Winner Scam',
    category: 'Advance-Fee Scam',
    difficulty: 'Easy',
    emoji: '🎰',
    isPhishing: true,
    tagline: 'You did not enter. You did not win. They want your money.',
    email: {
      from: 'International Lottery Commission',
      fromAddress: 'claims@megamillions-international-2024.org',
      to: 'undisclosed-recipients',
      subject: '🎉 CONGRATULATIONS!!! YOU WON $1,000,000 USD !!!',
      date: 'Today, 4:12 AM',
      senderBadge: 'External',
      body: [
        { text: '[FLAG:caps]CONGRATULATIONS LUCKY WINNER!!![/FLAG]' },
        { text: 'You have been [FLAG:unsolicited]randomly selected from 50 million email addresses worldwide[/FLAG] as a winner of our Mega Millions International Sweepstakes.' },
        { text: 'Your prize: [FLAG:unreal]ONE MILLION UNITED STATES DOLLARS ($1,000,000)[/FLAG] and a new BMW.' },
        { text: 'To claim your prize, please reply with:' },
        { text: '[FLAG:pii]• Full name\n• Home address\n• Date of birth\n• Bank account number\n• Copy of your ID / passport[/FLAG]' },
        { text: 'A small [FLAG:fee]processing fee of $250 USD[/FLAG] is required via Western Union to release your winnings.' },
        { text: 'Best regards,\nDr. James Williams\nClaims Director', style: 'signature' },
      ],
      flags: {
        caps: {
          title: 'ALL CAPS + Exclamation Spam',
          detail: 'Legitimate organizations write in normal sentences. Multiple exclamation marks and all-caps shouting are classic scam signals.',
        },
        unsolicited: {
          title: 'Unsolicited "Win"',
          detail: 'You cannot win a lottery you did not enter. Real lotteries require you to buy a ticket and contact winners through official, verifiable channels.',
        },
        unreal: {
          title: 'Too Good to Be True',
          detail: 'If the offer seems life-changing and came out of nowhere, it almost certainly isn\'t real.',
        },
        pii: {
          title: 'Identity Theft Bait',
          detail: 'No legitimate prize needs your bank account, passport copy, and birthday just to "release" money. This is how scammers drain accounts and steal identities.',
        },
        fee: {
          title: 'Advance Fee Red Flag',
          detail: 'If you have to pay money to receive money, it\'s a scam. Real prizes are paid in full — any fees come out of the winnings, not your pocket.',
        },
      },
      sender: {
        title: 'Generic / Fake Sender',
        detail: 'Look at the domain. Real organizations use their own domain — not random keywords + year.',
      },
    },
    tips: [
      'You cannot win a lottery you did not enter.',
      'Never pay fees to "release" a prize — that\'s a classic advance-fee scam.',
      'Never send copies of IDs or bank info to unsolicited senders.',
    ],
  },

  {
    id: 3,
    title: 'Work-From-Home Job Offer Scam',
    category: 'Job Scam',
    difficulty: 'Medium',
    emoji: '💼',
    isPhishing: true,
    tagline: 'Too-easy jobs that pay too much — with an upfront fee.',
    email: {
      from: 'Global Recruitz',
      fromAddress: 'hr@global-recruitz.net',
      to: 'you@example.com',
      subject: 'Immediate Start: Earn $5,000/week from home — No interview needed',
      date: 'Yesterday, 11:23 PM',
      senderBadge: 'External',
      body: [
        { text: 'Hi,' },
        { text: 'We reviewed your profile and you are [FLAG:vague]a perfect fit for our Data Entry Specialist position[/FLAG].' },
        { text: 'Compensation: [FLAG:pay]$5,000 USD per week[/FLAG], remote, flexible hours.' },
        { text: '[FLAG:no-interview]No interview is required[/FLAG] — we have already approved your application.' },
        { text: 'To get started, please [FLAG:kit]purchase our onboarding kit ($199) which includes a company laptop and training access[/FLAG]. You will be reimbursed on your first paycheck.' },
        { text: 'Send payment via [FLAG:crypto]Bitcoin or gift cards[/FLAG] to secure your spot. Only 3 positions remaining!' },
        { text: 'Welcome aboard!\nRachel — Global Recruitz', style: 'signature' },
      ],
      flags: {
        vague: {
          title: 'Vague Role, No Details',
          detail: 'Real recruiters cite specific experience, skills, or companies from your profile. Generic flattery ("perfect fit") is mass-sent.',
        },
        pay: {
          title: 'Unrealistic Compensation',
          detail: '$5,000/week (~$260k/year) for unskilled data entry is unrealistic. Anchoring with big numbers is designed to cloud judgment.',
        },
        'no-interview': {
          title: 'No Interview',
          detail: 'Legitimate employers interview candidates. "No interview needed" exists only to speed you toward the payment step.',
        },
        kit: {
          title: 'Pay-to-Work Scam',
          detail: 'You NEVER pay to start a job. Any request for "equipment fees" or "training kits" before work begins is a scam.',
        },
        crypto: {
          title: 'Untraceable Payment',
          detail: 'Gift cards and cryptocurrency cannot be reversed. Legitimate companies accept normal business payments from employees they pay — not the other way around.',
        },
      },
      sender: {
        title: 'Random Domain',
        detail: 'Real companies use their actual corporate domain (company.com), not generic "recruitz.net" placeholders.',
      },
    },
    tips: [
      'You should never pay money to start a job.',
      'Research the company on LinkedIn before responding.',
      'Real recruiters will video interview you, not hire you sight-unseen.',
    ],
  },

  {
    id: 4,
    title: 'Fake Tech Support "Virus Alert"',
    category: 'Tech Support Scam',
    difficulty: 'Medium',
    emoji: '💻',
    isPhishing: true,
    tagline: 'Microsoft will not cold-call you about viruses. Ever.',
    email: {
      from: 'Microsoft Security Center',
      fromAddress: 'support@microsft-windows-alert.com',
      to: 'you@example.com',
      subject: 'Critical: Trojan.Win32.KEYLOGGER detected — Your PC at risk',
      date: 'Today, 2:02 AM',
      senderBadge: 'External',
      body: [
        { text: 'Dear Microsoft User,' },
        { text: 'Our [FLAG:typo]Microsft Windows Security System[/FLAG] detected a severe infection on your device:' },
        { text: '[FLAG:fake-code]Threat: Trojan.Win32.KEYLOGGER\nRisk Level: CRITICAL\nError Code: 0x80004005[/FLAG]' },
        { text: 'Your personal files, saved passwords, and banking credentials are [FLAG:scare]actively being stolen right now[/FLAG].' },
        { text: 'Call our certified Windows technicians immediately at [FLAG:phone]+1-888-FAKE-NUM[/FLAG] for removal assistance.' },
        { text: 'Do not restart or disconnect your PC — [FLAG:control]this will cause permanent data loss[/FLAG].' },
        { text: 'Microsoft Windows Support Team', style: 'signature' },
      ],
      flags: {
        typo: {
          title: 'Misspelled Brand',
          detail: 'Microsoft with no "o"? That\'s deliberate. Scammers misspell brands to avoid simple filters — and real companies would never send typos.',
        },
        'fake-code': {
          title: 'Fake Technical Jargon',
          detail: 'Scary-sounding codes and virus names add false authority. A real security alert would come from your antivirus software, not an email.',
        },
        scare: {
          title: 'Panic Induction',
          detail: '"Your passwords are being stolen right now" is designed to stop you from thinking critically. Breathe. Verify before acting.',
        },
        phone: {
          title: 'Call-Back Scam',
          detail: 'Microsoft does not give out support phone numbers in emails. Calling the number puts you straight to a scammer who will "fix" your PC for a fee.',
        },
        control: {
          title: 'Blocking Normal Actions',
          detail: 'Telling you not to restart or call real support is how scammers keep control of the situation long enough to take your money.',
        },
      },
      sender: {
        title: 'Typo-Squatted Domain',
        detail: '"microsft-windows-alert.com" is not Microsoft. Legit Microsoft emails come from @microsoft.com / @accountprotection.microsoft.com.',
      },
    },
    tips: [
      'Microsoft, Apple, and Google NEVER contact users unsolicited about viruses.',
      'Never call phone numbers from security emails — open the official website yourself.',
      'If worried, scan your PC with trusted software — Windows Defender is built in.',
    ],
  },

  {
    id: 5,
    title: 'Package Delivery "Re-Deliver" Scam',
    category: 'Delivery Scam',
    difficulty: 'Medium',
    emoji: '📦',
    isPhishing: true,
    tagline: 'A tiny $1.99 fee — that quietly charges your card $99 every month.',
    email: {
      from: 'USPS Delivery',
      fromAddress: 'tracking@usps-delivery-update.info',
      to: 'you@example.com',
      subject: 'USPS: Your package could not be delivered',
      date: 'Today, 6:15 AM',
      senderBadge: 'External',
      body: [
        { text: 'Hello,' },
        { text: 'We attempted to deliver your package but [FLAG:vague-package]the address was incomplete[/FLAG].' },
        { text: 'Tracking number: [FLAG:fake-tracking]USPS2024-XX8274-BX[/FLAG]' },
        { text: 'To schedule re-delivery, [FLAG:shipping-fee]please pay the small re-shipping fee of $1.99[/FLAG] and confirm your address:' },
        { text: '[FLAG:sketchy-link]→ usps-delivery-update.info/reschedule ←[/FLAG]', style: 'button' },
        { text: 'If we do not hear back within 48 hours, your package will be returned to the sender.' },
        { text: 'Thank you,\nUSPS Automated System', style: 'signature' },
      ],
      flags: {
        'vague-package': {
          title: 'No Specifics',
          detail: 'You don\'t know what package this is about. Real carriers reference your actual order number and item.',
        },
        'fake-tracking': {
          title: 'Non-Standard Tracking',
          detail: 'USPS tracking numbers follow specific formats (e.g., 9400 1000 0000 0000 0000 00). Random letters and dashes aren\'t real.',
        },
        'shipping-fee': {
          title: 'Tiny-Fee Card Skim',
          detail: 'The real goal isn\'t $1.99. It\'s capturing your card details to charge hundreds later, or to enroll you in a "subscription."',
        },
        'sketchy-link': {
          title: 'Non-Official Domain',
          detail: 'Real USPS links go to usps.com. Never .info or .xyz domains.',
        },
      },
      sender: {
        title: 'Impersonation Domain',
        detail: 'USPS uses usps.com. Any other TLD (.info/.top/.xyz) should be treated as suspicious until proven otherwise.',
      },
    },
    tips: [
      'Go directly to the carrier\'s website and enter your real tracking number.',
      'Carriers will never charge you a tiny fee via email to deliver a package you\'re expecting.',
      'Check your card statements monthly — tiny fraudulent charges often hide in plain sight.',
    ],
  },

  {
    id: 6,
    title: 'CEO Wire Transfer (BEC) Scam',
    category: 'Business Email Compromise',
    difficulty: 'Hard',
    emoji: '👔',
    isPhishing: true,
    tagline: 'The CEO is in a meeting and suddenly urgently needs $15K wired.',
    email: {
      from: 'Sarah Chen — CEO',
      fromAddress: 'sarah.chen@companyy.com',
      to: 'you@example.com (Finance)',
      subject: 'URGENT — wire transfer needed, please handle',
      date: 'Today, 9:14 AM',
      senderBadge: 'External',
      body: [
        { text: 'Hi,' },
        { text: 'I\'m in back-to-back meetings and need you to [FLAG:urgency]process a vendor wire transfer today[/FLAG] — it\'s time-sensitive.' },
        { text: 'Amount: [FLAG:amount]$15,400 USD[/FLAG]' },
        { text: 'Recipient: Apex Consulting Group LLC' },
        { text: 'Wire details will come shortly from our new vendor contact. [FLAG:secrecy]Please don\'t mention this to anyone else, including the CFO — I\'ll brief the team after the deal closes.[/FLAG]' },
        { text: '[FLAG:no-call]Just respond to this email, don\'t call me, my phone is off in the meeting.[/FLAG]' },
        { text: 'Thanks,\nSarah', style: 'signature' },
      ],
      flags: {
        urgency: {
          title: 'Manufactured Urgency',
          detail: 'BEC attackers create time pressure so you act before verifying. Real executives rarely require same-day wires via email only.',
        },
        amount: {
          title: 'Below Review Threshold',
          detail: 'The amount is often chosen to be just under the limit that triggers secondary approval in your company\'s finance policies.',
        },
        secrecy: {
          title: 'Isolating You',
          detail: 'Real CEOs want more oversight on large transfers, not less. "Keep it quiet" exists solely to stop you from verifying with anyone who would notice.',
        },
        'no-call': {
          title: 'Blocks Verification',
          detail: 'Any email that specifically says "don\'t call me" is trying to prevent you from confirming identity on a second channel. Always call.',
        },
      },
      sender: {
        title: 'Look-Alike Domain',
        detail: 'company.com vs company[y].com — a double letter you\'d miss on a phone screen. Attackers register visually similar domains for BEC.',
      },
    },
    tips: [
      'Always verify urgent wire requests by phone or in-person before sending.',
      'Watch for slight domain misspellings: rn vs m, cornpany vs company, companyy vs company.',
      'Ask your finance team to enforce a "call-back" rule for any wire over a threshold.',
    ],
  },

  {
    id: 7,
    title: 'PayPal "Disputed Transaction" Scam',
    category: 'Payment Scam',
    difficulty: 'Medium',
    emoji: '💳',
    isPhishing: true,
    tagline: 'A fake charge that tricks you into clicking "dispute" on a scam page.',
    email: {
      from: 'PayPal Service',
      fromAddress: 'service@paypal-security.help',
      to: 'you@example.com',
      subject: 'You sent a payment of $749.99 USD to Bitcoin Merchant Ltd.',
      date: 'Today, 5:32 AM',
      senderBadge: 'External',
      body: [
        { text: 'Hello,' },
        { text: 'This is a confirmation that you have completed the following transaction:' },
        { text: '[FLAG:false-charge]Paid to: Bitcoin Merchant Ltd.\nAmount: $749.99 USD\nTransaction ID: 9X12-PQ77-8A[/FLAG]' },
        { text: 'If you [FLAG:confused]did not authorize this transaction[/FLAG], please [FLAG:link]click here to dispute within 24 hours[/FLAG].' },
        { text: 'After this window, the charge becomes [FLAG:pressure]final and non-refundable[/FLAG].' },
        { text: 'PayPal Team', style: 'signature' },
      ],
      flags: {
        'false-charge': {
          title: 'Fake Transaction',
          detail: 'The payment never happened. The scam is to get you worried, panicked, and click to "dispute" — which takes you to a credential-harvesting page.',
        },
        confused: {
          title: 'Weaponized Confusion',
          detail: 'You\'re confused, so you rush to the provided link. Instead, log into PayPal directly and check your activity — if it\'s not there, the email is fake.',
        },
        link: {
          title: 'Phishing Link',
          detail: 'The "dispute" link leads to a fake login page. Entering your credentials hands them to the attacker.',
        },
        pressure: {
          title: 'Deadline Pressure',
          detail: 'PayPal gives you months to dispute real charges. "Within 24 hours" is a scammer invention.',
        },
      },
      sender: {
        title: 'Fake PayPal Domain',
        detail: 'PayPal\'s real domain is paypal.com. Subdomains like paypal-security.help are not owned by PayPal.',
      },
    },
    tips: [
      'Never click links in payment confirmation emails — log into the app or site directly.',
      'Real PayPal disputes can be opened for up to 180 days on most transactions.',
      'Check the sender domain carefully — fake ones use .help, .co, .info.',
    ],
  },

  {
    id: 8,
    title: 'Google "Someone Has Your Password" Scam',
    category: 'Credential Phishing',
    difficulty: 'Hard',
    emoji: '🔐',
    isPhishing: true,
    tagline: 'The scariest kind: dressed up as the exact alerts real companies send.',
    email: {
      from: 'Google Security',
      fromAddress: 'no-reply@accounts-google.support',
      to: 'you@example.com',
      subject: 'Someone has your password',
      date: 'Today, 7:45 AM',
      senderBadge: 'External',
      body: [
        { text: 'Hi,' },
        { text: 'Someone just used your password to try to sign in to your Google Account.' },
        { text: '[FLAG:location]Location: Tver, Russia\nDevice: Windows 10, Chrome\nTime: Today, 07:40 UTC[/FLAG]' },
        { text: 'Google stopped the sign-in attempt. You should [FLAG:cta]review your account activity immediately[/FLAG].' },
        { text: '[FLAG:fake-button]REVIEW ACTIVITY →[/FLAG]', style: 'button' },
        { text: 'If this wasn\'t you, [FLAG:reset]reset your password now[/FLAG] to keep your account safe.' },
        { text: 'Google Account Team', style: 'signature' },
      ],
      flags: {
        location: {
          title: 'Realistic-Looking Details',
          detail: 'This email is copying the style of real Google alerts almost perfectly. Details lend credibility — but the sender domain is the giveaway.',
        },
        cta: {
          title: 'Urgent Click Bait',
          detail: 'Real alerts say "check your activity at myaccount.google.com" — they don\'t push urgent buttons.',
        },
        'fake-button': {
          title: 'Fake Button → Fake Login',
          detail: 'The button leads to a page that looks exactly like the Google sign-in page — but entering your password sends it straight to the attacker.',
        },
        reset: {
          title: 'Credential Harvest',
          detail: 'Asking you to "reset" via their link is a trick. Go directly to accounts.google.com to change your password.',
        },
      },
      sender: {
        title: 'Look-Alike Google Domain',
        detail: 'Google sends security emails from no-reply@google.com and accounts.google.com — NOT accounts-google.support (a domain anyone can register).',
      },
    },
    tips: [
      'Always check sender domain on security emails — attackers imitate the layout but can\'t forge the domain.',
      'Go to accounts.google.com/security directly instead of clicking email links.',
      'Enable 2-step verification so a stolen password alone cannot access your account.',
    ],
  },

  {
    id: 9,
    title: 'Fake IRS Tax "Final Notice"',
    category: 'Government Impersonation',
    difficulty: 'Medium',
    emoji: '🏛️',
    isPhishing: true,
    tagline: 'The IRS does not email or demand gift cards. Period.',
    email: {
      from: 'Internal Revenue Service',
      fromAddress: 'irs-notification@gov-tax-collect.com',
      to: 'you@example.com',
      subject: 'FINAL NOTICE — Unpaid Federal Tax Liability',
      date: 'Yesterday, 9:08 PM',
      senderBadge: 'External',
      body: [
        { text: 'Taxpayer,' },
        { text: 'Our records indicate a [FLAG:amount]federal tax liability of $2,345.00[/FLAG] in unpaid taxes.' },
        { text: 'If payment is not received within [FLAG:deadline]48 hours[/FLAG], we will be forced to:' },
        { text: '[FLAG:threats]• Issue a warrant for your arrest\n• Suspend your Social Security Number\n• Garnish all wages and bank accounts[/FLAG]' },
        { text: 'Pay immediately via [FLAG:payment]iTunes gift cards, Google Play cards, or Bitcoin[/FLAG].' },
        { text: 'Call our collections officer: [FLAG:phone]+1-202-555-FAKE[/FLAG]' },
        { text: 'Internal Revenue Service — Collections Unit', style: 'signature' },
      ],
      flags: {
        amount: {
          title: 'Invented Liability',
          detail: 'The IRS contacts you by mail first, with a specific reference code you can verify online. A random amount in an email is a scam.',
        },
        deadline: {
          title: 'Absurd Deadline',
          detail: 'Actual IRS collection letters give you weeks to respond and appeal. 48-hour ultimatums are pure scam pressure.',
        },
        threats: {
          title: 'Arrest / SSN Threats',
          detail: 'The IRS cannot arrest you via email, suspend your SSN, or seize accounts without court proceedings. These threats are psychological abuse.',
        },
        payment: {
          title: 'Gift Card Payment',
          detail: 'NO government agency accepts gift cards or cryptocurrency as payment. This alone makes the email a 100% certain scam.',
        },
        phone: {
          title: 'Fake Callback Number',
          detail: 'The real IRS number is 1-800-829-1040, and they never tell you to call back to discuss arrest warrants.',
        },
      },
      sender: {
        title: 'Fake Government Domain',
        detail: 'The IRS uses @irs.gov. No other domain — not gov-tax-collect.com, not irs-payment.net — is legitimate.',
      },
    },
    tips: [
      'The IRS will never ask for payment via gift cards, wire transfer, or cryptocurrency.',
      'The IRS initiates contact by physical mail, not email or phone.',
      'If unsure, call the IRS directly at 1-800-829-1040 to confirm.',
    ],
  },

  {
    id: 10,
    title: 'Romance / Social Media Scam',
    category: 'Social Engineering',
    difficulty: 'Hard',
    emoji: '💔',
    isPhishing: true,
    tagline: 'A long slow manipulation — starts with a "hello" and ends with your savings.',
    email: {
      from: 'James Morrison',
      fromAddress: 'lonelyheart_james@mail-service.top',
      to: 'you@example.com',
      subject: 'Hi beautiful — I saw your profile 💕',
      date: 'Today, 10:32 PM',
      senderBadge: 'External',
      body: [
        { text: 'Hello my dear,' },
        { text: 'My name is Captain James Morrison. I\'m a [FLAG:persona]widowed US Army doctor currently deployed in Yemen[/FLAG].' },
        { text: 'I saw your profile on Facebook and my heart jumped. [FLAG:love-fast]You are the most beautiful woman I have ever seen, and I feel we are destined to be together.[/FLAG]' },
        { text: '[FLAG:isolation]I cannot video call due to military security protocols[/FLAG], but my feelings for you are real.' },
        { text: 'I have inherited [FLAG:money-bait]$4.2 million from my late father[/FLAG] that I need to move out of Yemen for safety. I have no one else I can trust — [FLAG:request]could you help me by receiving a wire transfer in your account? Or lend me $800 for a customs release fee?[/FLAG]' },
        { text: 'I promise, once I return, we will start our life together. With love,\nJames 🌹', style: 'signature' },
      ],
      flags: {
        persona: {
          title: 'Classic Scam Persona',
          detail: 'Deployed soldier, doctor, engineer on oil rigs, widowed — these tragic, high-status personas are a scammer staple precisely because they inspire sympathy.',
        },
        'love-fast': {
          title: 'Love-Bombing',
          detail: 'Intense feelings after no real interaction is a manipulation tactic called "love-bombing." Real relationships develop gradually.',
        },
        isolation: {
          title: 'No Video, No Meeting',
          detail: 'A real person can always find 5 minutes for a quick video call. "Security protocols" and "bad connection" are invented barriers.',
        },
        'money-bait': {
          title: 'Inheritance Hook',
          detail: 'The inheritance / locked fortune story has existed for decades (originally the "Nigerian Prince" letter). It\'s bait for an advance-fee scam.',
        },
        request: {
          title: 'The Ask',
          detail: 'Every romance scam eventually asks for money — for flights, medical bills, customs fees, emergencies. Any ask is the signal to walk away.',
        },
      },
      sender: {
        title: 'Burner Email Domain',
        detail: '.top, .click, .work, .monster domains are cheap to register and frequently used for scams. Real people usually use gmail/outlook/apple.',
      },
    },
    tips: [
      'Never send money to someone you\'ve never met in person.',
      'Reverse-image-search profile pictures — scammers steal them from real people.',
      'If they refuse to video call, assume they\'re not who they claim.',
    ],
  },

  // ========= LEGIT emails for comparison =========
  {
    id: 11,
    title: '[Legit] Real GitHub Sign-In',
    category: 'Legitimate',
    difficulty: 'Reference',
    emoji: '✅',
    isPhishing: false,
    tagline: 'What a genuine security notification from a major company looks like.',
    email: {
      from: 'GitHub',
      fromAddress: 'noreply@github.com',
      to: 'you@example.com',
      subject: '[GitHub] A new device signed in',
      date: 'Today, 8:02 AM',
      senderBadge: 'Verified',
      body: [
        { text: 'Hey @you,' },
        { text: 'A new device has signed in to your GitHub account.' },
        { text: 'Device: MacBook Pro\nBrowser: Chrome 129 on macOS\nLocation: approximate — New York, US\nTime: 2026-04-21 12:02 UTC' },
        { text: 'If this was you, you can ignore this email.' },
        { text: 'If not, go to https://github.com/settings/security to review active sessions and change your password. You can reach Support at https://support.github.com.' },
        { text: 'Thanks,\nThe GitHub Team', style: 'signature' },
      ],
      flags: {},
      sender: {
        title: 'Legitimate Domain',
        detail: 'github.com is the real GitHub domain.',
      },
    },
    tips: [
      'Real alerts stay calm and informational — no threats, no urgency.',
      'They point you to the brand\'s real settings URL, not to a button.',
      'They give you context (device, location, time) you can verify.',
    ],
  },
  {
    id: 12,
    title: '[Legit] Real Amazon Order Confirmation',
    category: 'Legitimate',
    difficulty: 'Reference',
    emoji: '✅',
    isPhishing: false,
    tagline: 'A legit order confirmation has your real name and order details.',
    email: {
      from: 'Amazon.com',
      fromAddress: 'auto-confirm@amazon.com',
      to: 'you@example.com',
      subject: 'Your Amazon.com order of "USB-C Cable (6ft)" has shipped',
      date: 'Yesterday, 2:14 PM',
      senderBadge: 'Verified',
      body: [
        { text: 'Hello Aayam,' },
        { text: 'Your order #112-3847291-0012934 has shipped.' },
        { text: 'USB-C Cable (6ft, Braided) — $9.99\nEstimated delivery: Tuesday, April 22' },
        { text: 'Track your package from Your Orders at https://amazon.com/orders.' },
        { text: 'Thanks for shopping with us.\nAmazon.com Customer Service', style: 'signature' },
      ],
      flags: {},
      sender: {
        title: 'Legitimate Domain',
        detail: 'amazon.com — exact brand domain, no extra words.',
      },
    },
    tips: [
      'Order confirmations use your real name and a real order number.',
      'Always manage orders from your account page, not email links.',
      'No urgency, no threats, no "act within 24 hours".',
    ],
  },
];

// helper
export const getScenario = (id) => SCENARIOS.find((s) => s.id === Number(id));
export const PHISHING_SCENARIOS = SCENARIOS.filter((s) => s.isPhishing);
export const LEGIT_SCENARIOS = SCENARIOS.filter((s) => !s.isPhishing);
