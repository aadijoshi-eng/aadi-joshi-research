export type EditorialSource = {
  label: string;
  url: string;
};

export type FailureMechanism = "Governance" | "Capital allocation" | "Operations" | "Strategy" | "Liquidity";

export type CorporateAutopsyReport = {
  slug: string;
  title: string;
  industry: string;
  crisisOutcome: string;
  timePeriod: string;
  mainBusinessProblem: string;
  readTime: string;
  contentStatus: "complete";
  summary: string;
  name: string;
  mechanisms: FailureMechanism[];
  markdown: string;
  sources: EditorialSource[];
};

export type DevelopmentBrief = {
  id: string;
  slug: string;
  title: string;
  name: string;
  deck: string;
  category: string;
  author: string;
  date: string;
  estimatedReadTime: string;
  tags: string[];
  contentStatus: "complete";
  markdown: string;
  sources: EditorialSource[];
};

export const corporateAutopsyReports: CorporateAutopsyReport[] = [
  {
    slug: "arthur-andersen",
    title: "Corporate Autopsy: Arthur Andersen",
    industry: "Audit, tax, and professional services",
    crisisOutcome: "Clients left, and Andersen ended its U.S. public-company audit practice",
    timePeriod: "1998-2005",
    mainBusinessProblem: "How did Andersen’s work for Enron affect clients’ trust in its audits?",
    readTime: "3-4 min",
    contentStatus: "complete",
    name: "Arthur Andersen",
    summary: "Why did clients leave the audit firm before the Supreme Court overturned its conviction?",
    mechanisms: ["Governance", "Operations", "Strategy"],
    markdown: `# Corporate Autopsy: Arthur Andersen

**Industry:** Audit, tax, and professional services\x20\x20
**Crisis / Outcome:** Loss of audit credibility, client departures, and the end of its public-company audit practice\x20\x20
**Time Period:** 1998-2005\x20\x20
**Main Business Problem:** An audit firm whose commercial survival depended on trust lost the confidence of clients, regulators, and capital markets\x20\x20
**Read Time:** 3-4 min

## Why clients left

Arthur Andersen had already settled a major SEC case over its audits of Waste Management when Enron’s bankruptcy brought its work under scrutiny again. Andersen’s handling of Enron documents led to a 2002 obstruction conviction. By the time the Supreme Court reversed that conviction in 2005 over flawed jury instructions, the firm had lost its public-company audit practice.

## Who pays the auditor?

Arthur Andersen was one of the “Big Five” accounting firms. It provided audits, tax advice and consulting to large organizations. In an audit, an independent accountant examines whether a company presents its financial statements fairly.

The company being audited pays the auditor. Investors and regulators rely on the auditor to challenge the company’s accounting when necessary. That arrangement raises a question about independence, especially when the auditor also earns substantial consulting fees from the same client.

## Audit quality and independence

**1. Repeated audit-quality warning signs.** In June 2001, Andersen agreed to a $7 million civil penalty, an antifraud injunction, and an SEC censure in the Waste Management matter. The SEC said Andersen had issued unqualified audit reports on financial statements that materially overstated income. That record made Enron look less like an isolated surprise.

**2. Independence and incentive pressure.** A congressional investigation reported that Enron paid Andersen $52 million in 2000: $25 million for audit work and $27 million for consulting and other services. Those fees do not by themselves prove that an audit opinion was improper. They do show why audit committees must evaluate both actual independence and the appearance of independence.

**3. Failure to control a high-risk engagement.** Enron announced in November 2001 that it would restate financial statements dating to 1997. Andersen’s national reputation was tied to work performed by an engagement team and the firm’s internal review system. A partnership structure did not isolate the damage: one office’s failure threatened the entire network.

**4. Document-retention decisions intensified the crisis.** Andersen acknowledged that Enron-related paper and electronic records had been destroyed. The later criminal case focused on whether personnel were corruptly persuaded to destroy documents. The Supreme Court did not decide that every document decision was proper; it held that the jury instructions failed to require the necessary consciousness of wrongdoing.

## Timeline

- **June 19, 2001:** Andersen settles the SEC’s Waste Management case and accepts a $7 million penalty.
- **November 8, 2001:** Enron announces that it will restate financial statements dating to 1997.
- **December 2, 2001:** Enron files for Chapter 11 bankruptcy protection.
- **March 14, 2002:** A federal obstruction indictment against Andersen is unsealed.
- **June 15, 2002:** A jury finds Andersen guilty; the firm tells the SEC it will stop practicing before the agency by August 31.
- **August 31, 2002:** Andersen ends its public-company audit practice in the United States.
- **May 31, 2005:** The Supreme Court unanimously reverses the conviction because of defective jury instructions.

## What the appeal could change

The evidence points to a loss of confidence as the main reason Andersen’s practice fell apart. There was no ordinary bankruptcy, and the available records don’t establish a cash shortage as the primary cause. Public companies switched auditors. Staff and practices moved elsewhere, leaving four large firms in place of the Big Five.

The 2005 ruling corrected a legal error. It couldn’t restore the client relationships, licenses or staff Andersen had lost three years earlier.

## What Andersen could have done

Andersen could have responded to the Waste Management case with stronger national audit review, clearer escalation rules, and greater authority for professionals who challenged aggressive accounting. The firm also could have reduced non-audit services for major audit clients and used stricter conflict checks. Once Enron came under scrutiny, an immediate legal hold, meaning an order preserving potentially relevant records, should have replaced ordinary document-retention procedures. Earlier, more transparent cooperation might not have prevented every legal consequence, but it could have reduced uncertainty and reputational damage.

## What the case shows

- An audit opinion has value only while investors trust the firm that signs it.
- Audit committees need to consider whether consulting fees could influence an auditor’s judgment or appear to do so.
- Clients and employees can leave long before a court decides an appeal.

## Sources

- [SEC enforcement record: Waste Management audit](https://www.sec.gov/enforcement-litigation/litigation-releases/lr-17039)
- [SEC testimony on Enron’s November 2001 restatement](https://www.sec.gov/news/testimony/121201tsrkh.htm)
- [Congressional report on Enron oversight and audit fees](https://www.govinfo.gov/content/pkg/CPRT-107SPRT82147/html/CPRT-107SPRT82147.htm)
- [SEC statement after the Andersen verdict](https://www.sec.gov/news/press/2002-89.htm)
- [Supreme Court opinion: Arthur Andersen LLP v. United States](https://supreme.justia.com/cases/federal/us/544/696/)

`,
    sources: [
      { label: "SEC enforcement record: Waste Management audit", url: "https://www.sec.gov/enforcement-litigation/litigation-releases/lr-17039" },
      { label: "SEC testimony on Enron’s November 2001 restatement", url: "https://www.sec.gov/news/testimony/121201tsrkh.htm" },
      { label: "Congressional report on Enron oversight and audit fees", url: "https://www.govinfo.gov/content/pkg/CPRT-107SPRT82147/html/CPRT-107SPRT82147.htm" },
      { label: "SEC statement after the Andersen verdict", url: "https://www.sec.gov/news/press/2002-89.htm" },
      { label: "Supreme Court opinion: Arthur Andersen LLP v. United States", url: "https://supreme.justia.com/cases/federal/us/544/696/" },
    ],
  },
  {
    slug: "silicon-valley-bank",
    title: "Corporate Autopsy: Silicon Valley Bank",
    industry: "Commercial banking",
    crisisOutcome: "Regulators closed SVB on March 10, 2023. The FDIC moved deposits and assets to a bridge bank",
    timePeriod: "2020-2023",
    mainBusinessProblem: "Why did Silicon Valley Bank have to sell securities at a loss when depositors wanted their money back?",
    name: "Silicon Valley Bank",
    summary: "How did rising interest rates and a run on deposits bring down the bank?",
    mechanisms: ["Liquidity", "Capital allocation", "Governance"],
    readTime: "4-5 min",
    contentStatus: "complete",
    markdown: `# Corporate Autopsy: Silicon Valley Bank

**Industry:** Commercial banking\x20\x20
**Crisis / Outcome:** Closed by regulators on March 10, 2023; deposits and assets transferred through an FDIC bridge-bank resolution\x20\x20
**Time Period:** 2020-2023\x20\x20
**Main Business Problem:** A concentrated, rate-sensitive balance sheet combined with deposits that could leave quickly\x20\x20
**Read Time:** 4-5 min

## The run on deposits

Silicon Valley Bank failed in March 2023 after a rapid run on deposits exposed weaknesses in its balance sheet and liquidity planning. The Federal Reserve’s review found that the bank grew quickly, failed to manage interest-rate and liquidity risk adequately, and was not supervised forcefully enough as its risk profile changed. Higher interest rates reduced the market value of the bank’s long-duration securities. When SVB announced a securities sale and capital plan, confidence broke among depositors who were unusually concentrated and often uninsured.

## Where the deposits came from

SVB served venture-backed technology and life sciences companies, their founders and investment funds. Many of those customers depended on the same sources of funding. Deposits grew quickly when rates were low, and the bank invested much of that money in longer-term securities. Those investments became harder to sell without a loss when rates rose.

## Why the bank ran short of cash

**1. Interest-rate exposure.** When market rates rose, the value of fixed-rate securities fell. The Federal Reserve review concluded that SVB had not effectively managed the resulting interest-rate risk.

**2. Uninsured deposits.** Many venture and technology customers held more than the insured limit. Because these customers were connected, they were more likely to withdraw at the same time.

**3. Liquidity planning.** SVB had too little cash available to cover a severe run. Selling securities to meet withdrawals made its losses visible just as depositors were losing confidence.

**4. Oversight.** The Federal Reserve found that managers failed to address growing risks, internal reviews did too little to challenge decisions, and supervisors were slow to intervene.

## Timeline

- **2020-2021:** SVB’s deposits grow rapidly during the low-rate, venture-funding boom.
- **2022:** Rising rates reduce the market value of long-duration securities while venture funding and deposits slow.
- **March 8, 2023:** SVB announces securities sales and a plan to raise capital.
- **March 9, 2023:** Customers attempt to withdraw deposits at extraordinary speed.
- **March 10, 2023:** California regulators close SVB and appoint the FDIC as receiver.
- **March 12, 2023:** Federal authorities invoke a systemic-risk exception to protect all depositors.

## What happened to customers

The closure disrupted companies that relied on SVB for payroll, deposits, credit and payments. The FDIC set up Silicon Valley Bridge Bank and later arranged a sale to First Citizens. Investors and regulators then paid closer attention to uninsured deposits, losses on securities and how much cash banks could raise during a run.

## How SVB could have reduced the risk

SVB could have shortened the duration of its securities portfolio, hedged more of its rate exposure, diversified deposits, and maintained a larger buffer of immediately available liquidity. Its board and risk leaders also needed to run severe but plausible withdrawal scenarios before a capital raise was necessary. Better communication might have helped at the margin, but it could not substitute for a balance sheet designed to withstand loss of confidence.

## What the case shows

- A bank can report adequate capital and still run short of cash.
- A bank that serves similar customers may face many withdrawals at once.
- Rising rates can force a bank to realize losses if it has to sell securities to pay depositors.

## Sources

- [Federal Reserve review of SVB supervision and regulation](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)
- [FDIC failed-bank record](https://www.fdic.gov/resources/resolutions/bank-failures/failed-bank-list/silicon-valley.html)
- [FDIC announcement on the Silicon Valley Bridge Bank](https://www.fdic.gov/news/press-releases/2023/pr23020.html)`,
    sources: [
      {
        "label": "Federal Reserve review of SVB supervision and regulation",
        "url": "https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf"
      },
      {
        "label": "FDIC failed-bank record",
        "url": "https://www.fdic.gov/resources/resolutions/bank-failures/failed-bank-list/silicon-valley.html"
      },
      {
        "label": "FDIC announcement on the Silicon Valley Bridge Bank",
        "url": "https://www.fdic.gov/news/press-releases/2023/pr23020.html"
      }
    ],
  },
  {
    slug: "boeing",
    title: "Corporate Autopsy: Boeing",
    industry: "Aerospace manufacturing and defense",
    crisisOutcome: "Boeing continued operating as the Federal Aviation Administration tightened oversight and limited production",
    timePeriod: "2018-2026",
    mainBusinessProblem: "I looked at how problems with engineering oversight and factory inspections affected aircraft safety and deliveries.",
    readTime: "3-4 min",
    contentStatus: "complete",
    name: "Boeing",
    summary: "How did gaps in engineering oversight and quality control disrupt aircraft production?",
    mechanisms: ["Operations", "Governance", "Strategy"],
    markdown: `# Corporate Autopsy: Boeing

**Industry:** Aerospace manufacturing and defense\x20\x20
**Crisis / Outcome:** Continuing safety, quality-control, legal, and trust crisis\x20\x20
**Time Period:** 2018-2026\x20\x20
**Main Business Problem:** Repeated failures in engineering oversight, manufacturing quality, safety culture, and organizational accountability\x20\x20
**Read Time:** 3-4 min

## Two safety failures

Two 737 MAX crashes in 2018 and 2019 exposed weaknesses in aircraft design, certification, and communication with regulators. The January 2024 separation of a door plug from an Alaska Airlines 737-9 MAX then showed that serious manufacturing and quality-control problems remained. Regulators increased oversight and restricted production while Boeing changed leadership and implemented a corrective plan. Financial performance improved in 2025, but rebuilding trust with regulators, airlines, employees, and passengers remains a central business challenge.

## Why production delays matter

Boeing is one of the world’s largest aerospace companies and one of two dominant manufacturers of large commercial aircraft. It also produces military aircraft, satellites, and related services.

Its commercial business depends on regulatory approval, complex global suppliers, precise manufacturing, and airline confidence. A safety or quality failure can therefore interrupt deliveries, delay cash collection, increase legal costs, and damage the entire company’s reputation.

## Certification and factory oversight

**1. Certification and communication failures.** The 737 MAX was introduced as an updated version of an existing aircraft family. The Justice Department’s 2021 case alleged that Boeing employees withheld important information from the Federal Aviation Administration group responsible for evaluating pilot-training requirements. This weakened the certification process surrounding the Maneuvering Characteristics Augmentation System, or MCAS.

**2. Inadequate manufacturing controls.** The National Transportation Safety Board found that four bolts intended to secure the Alaska Airlines aircraft’s door plug were missing after earlier factory work. Its final 2025 findings identified inadequate training, guidance, and oversight of Boeing factory employees.

**3. Factory procedures.** The 2024 incident occurred after Boeing had already promised major reforms following the earlier MAX crisis. The FAA’s production audit found noncompliance involving manufacturing-process controls, parts handling and storage, and product controls. The company’s earlier reforms had yet to reach some routine factory work.

**4. Insufficient accountability and oversight.** The FAA concluded that Boeing needed a stronger safety culture and increased its direct presence in Boeing and supplier facilities. In May 2024, the Justice Department also determined that Boeing had breached obligations under its 2021 deferred prosecution agreement by failing to fully implement an effective compliance program.

## Timeline

- **October 29, 2018:** Lion Air Flight 610 crashes.
- **March 10, 2019:** Ethiopian Airlines Flight 302 crashes; the two accidents result in 346 deaths combined.
- **March 2019:** Regulators ground the 737 MAX.
- **January 7, 2021:** Boeing enters a deferred prosecution agreement with the Justice Department.
- **January 5, 2024:** A door plug separates from Alaska Airlines Flight 1282.
- **January 24, 2024:** The FAA blocks Boeing from expanding MAX production.
- **June 24, 2025:** The NTSB adopts its findings on the door-plug incident.

## Deliveries and cash flow

The earlier crashes produced severe human, legal, and reputational consequences. After the 2024 incident, the FAA grounded 171 737-9 MAX aircraft for inspection and increased manufacturing oversight.

Boeing delivered 83 commercial aircraft in the first quarter of 2024, down from 130 a year earlier. Commercial-airplane revenue fell 31%, partly reflecting lower 737 deliveries and customer considerations related to the grounding. Boeing eventually reported an $11.8 billion companywide net loss for 2024, although that figure also included a major labor strike and losses in defense programs.

In 2025, Boeing reported $89.5 billion in revenue and 600 commercial deliveries. Despite that recovery, Boeing still identified rebuilding trust as a priority.

**Second-quarter results, July 28, 2026.** Boeing reported $24.6 billion in revenue and positive free cash flow for the quarter alongside a GAAP net loss. At June 30, it held $20.0 billion in cash and marketable securities against $45.9 billion in consolidated debt. The improvement in cash flow left a separate question about how consistently Boeing could deliver aircraft while meeting safety and certification requirements.

## What Boeing could have done

Boeing could have given an independent safety organization direct authority to stop production and report concerns to the board. Employee reports, missing paperwork, and recurring defects should have triggered automatic production reviews. Management also could have increased training and inspections before raising output. Supplier integration should have been judged by defect rates and traceability, not simply delivery schedules.

## What the case shows

- Employees need a way to stop work when they find a safety problem.
- Raising production targets can make defects harder to catch if inspections fall behind.
- A recovery in deliveries alone says little about whether safety controls have improved.

## Sources

- [NTSB recommendations following the 737 MAX crashes](https://www.ntsb.gov/news/press-releases/Pages/NR20190926.aspx)
- [NTSB findings on the Alaska Airlines door-plug incident](https://www-s.ntsb.gov/news/press-releases/Pages/NR20250624.aspx)
- [FAA action restricting Boeing’s MAX production](https://www.faa.gov/newsroom/faa-halts-boeing-max-production-expansion-improve-quality-control-also-lays-out-extensive)
- [United States v. The Boeing Company: Department of Justice](https://www.justice.gov/criminal/criminal-fraud/case/united-states-v-boeing-company)
- [Boeing’s full-year 2024 financial results](https://investors.boeing.com/investors/news/press-release-details/2025/Boeing-Reports-Fourth-Quarter-Results/default.aspx)
- [Boeing’s full-year 2025 financial results](https://investors.boeing.com/investors/news/press-release-details/2026/Boeing-Reports-Fourth-Quarter-Results/default.aspx)
- [Boeing’s second-quarter results, July 28, 2026](https://boeing.mediaroom.com/2026-07-28-Boeing-Reports-Second-Quarter-Results)`,
    sources: [
      { label: "NTSB recommendations following the 737 MAX crashes", url: "https://www.ntsb.gov/news/press-releases/Pages/NR20190926.aspx" },
      { label: "NTSB findings on the Alaska Airlines door-plug incident", url: "https://www-s.ntsb.gov/news/press-releases/Pages/NR20250624.aspx" },
      { label: "FAA action restricting Boeing’s MAX production", url: "https://www.faa.gov/newsroom/faa-halts-boeing-max-production-expansion-improve-quality-control-also-lays-out-extensive" },
      { label: "United States v. The Boeing Company: Department of Justice", url: "https://www.justice.gov/criminal/criminal-fraud/case/united-states-v-boeing-company" },
      { label: "Boeing’s full-year 2024 financial results", url: "https://investors.boeing.com/investors/news/press-release-details/2025/Boeing-Reports-Fourth-Quarter-Results/default.aspx" },
      { label: "Boeing’s full-year 2025 financial results", url: "https://investors.boeing.com/investors/news/press-release-details/2026/Boeing-Reports-Fourth-Quarter-Results/default.aspx" },
      { label: "Boeing’s second-quarter results, July 28, 2026", url: "https://boeing.mediaroom.com/2026-07-28-Boeing-Reports-Second-Quarter-Results" },
    ],
  }
];

export const developmentBriefs: DevelopmentBrief[] = [
  {
    id: "64182",
    slug: "avidxchange-goes-private",
    title: "Charlotte Fintech AvidXchange Goes Private in $2.2 Billion Deal",
    name: "AvidXchange",
    deck: "TPG and Corpay took the Charlotte payments company private in a deal worth about $2.2 billion.",
    category: "Finance & M&A",
    author: "Aadi Joshi",
    date: "August 20, 2026",
    estimatedReadTime: "4 minutes",
    tags: ["Charlotte","Fintech","M&A","Private Equity"],
    contentStatus: "complete",
    markdown: `# Charlotte Fintech AvidXchange Goes Private in $2.2 Billion Deal

*TPG and Corpay’s acquisition ends the company’s Nasdaq chapter and starts a new test for one of Charlotte’s biggest fintech success stories.*

**Category:** Finance & M&A\x20\x20
**Author:** Aadi Joshi\x20\x20
**Date:** August 20, 2026\x20\x20
**Estimated read time:** 4 minutes\x20\x20
**Tags:** Charlotte, Fintech, M&A, Private Equity\x20\x20

## AvidXchange goes private

AvidXchange, a Charlotte-based company that helps businesses manage invoices and payments, is no longer publicly traded. On October 15, 2025, private-equity firm TPG and corporate-payments company Corpay completed their acquisition of AvidXchange in a deal valuing the company at about $2.2 billion.

AvidXchange grew from a Charlotte financial technology company into a national provider of accounts payable software. Its customers can approve supplier invoices, track bills and make payments with less manual data entry and fewer paper checks.

## The terms of the deal

The acquisition was announced in May 2025. AvidXchange shareholders received $10 in cash for each share they owned, and the deal closed after shareholder and regulatory approvals.

TPG took a majority stake through its private equity business. Corpay, which already processes corporate payments, took a minority stake.

After the acquisition, AvidXchange shares stopped trading on Nasdaq. TPG gained control of the company.

Private companies generally have fewer public reporting requirements. AvidXchange still answers to its owners and lenders, but outsiders have less quarterly financial information to work with.

## Why the payment network matters

The buyers are betting that many middle-market companies still have room to modernize how they process bills and make payments. AvidXchange says its platform serves more than 8,500 businesses and has connected buyers with more than 1.35 million supplier customers over the past five years.

A customer can use the same software to pay more of its suppliers as the network grows. More payment options and connections to accounting software could also make it more useful.

The $10-per-share offer was above AvidXchange’s trading price on the announcement date. The $2.2 billion price tells us what the buyers were willing to pay. It doesn’t establish how fast the business will grow.

## What changes under private ownership

Going private can give a company more room to invest without being judged every three months by the stock market. That may be useful for software companies that want to spend heavily on product development, sales teams, or new partnerships.

## Measuring growth after the buyout

Charlotte’s financial sector includes software companies that handle payments for businesses across the country. The buyout makes it harder to tell how quickly one of those companies is growing.

Customer counts and hiring could help show whether TPG and Corpay carry out their expansion plans. Product announcements alone reveal little about sales.

## Sources

- [AvidXchange announces completion of the TPG and Corpay acquisition](https://www.avidxchange.com/press-releases/tpg-corpay-complete-acquisition-of-avidxchange/)
- [AvidXchange’s SEC filing on the completed merger](https://www.sec.gov/Archives/edgar/data/1858257/000119312525239635/d49921d8k.htm)
- [Corpay announcement on its investment and the completed transaction](https://investor.corpay.com/news-releases/news-release-details/corpay-and-tpg-close-avidxchange-acquisition/)`,
    sources: [
      { label: "AvidXchange announces completion of the TPG and Corpay acquisition", url: "https://www.avidxchange.com/press-releases/tpg-corpay-complete-acquisition-of-avidxchange/" },
      { label: "AvidXchange’s SEC filing on the completed merger", url: "https://www.sec.gov/Archives/edgar/data/1858257/000119312525239635/d49921d8k.htm" },
      { label: "Corpay announcement on its investment and the completed transaction", url: "https://investor.corpay.com/news-releases/news-release-details/corpay-and-tpg-close-avidxchange-acquisition/" },
    ],
  },
  {
    id: "64183",
    slug: "genentech-holly-springs",
    title: "Genentech’s Holly Springs Bet Grew From $700 Million to $2 Billion",
    name: "Genentech Holly Springs",
    deck: "Construction began in August 2025. Genentech later raised its planned investment to about $2 billion.",
    category: "Triangle Tech & Biotech",
    author: "Aadi Joshi",
    date: "August 20, 2026",
    estimatedReadTime: "4 minutes",
    tags: ["Biotech","Holly Springs","Research Triangle","Manufacturing"],
    contentStatus: "complete",
    markdown: `# Genentech’s Holly Springs Bet Grew From $700 Million to $2 Billion

*The biotech company’s expanded investment shows why the Triangle is becoming a place where medicines are not only invented, but manufactured at scale.*

**Category:** Triangle Tech & Biotech\x20\x20
**Author:** Aadi Joshi\x20\x20
**Date:** August 20, 2026\x20\x20
**Estimated read time:** 4 minutes\x20\x20
**Tags:** Biotech, Holly Springs, Research Triangle, Manufacturing\x20\x20

## Genentech expands its plans

In May 2025, Genentech announced plans to invest more than $700 million in a 700,000-square-foot plant in Holly Springs. The initial plan called for more than 400 manufacturing jobs once the plant opened.

Construction began in Wake County in August 2025. On January 20, 2026, Genentech said it would more than double its investment to approximately $2 billion and add 100 more manufacturing jobs, bringing the total planned manufacturing workforce to more than 500 people.

## What the facility will do

Genentech, a member of the Roche Group, says the Holly Springs site will support its portfolio of next-generation metabolic medicines. The company has described it as its first manufacturing facility on the East Coast and expects it to be operational by 2029.

The facility is planned as a high-volume fill-finish operation. “Fill-finish” is the stage in which a medicine is placed into its final container, such as a vial, syringe, or injector, after the drug itself has been produced. It sounds simple, but it is one of the most tightly controlled parts of pharmaceutical manufacturing.

Running the plant will require equipment operators, maintenance staff and quality control teams, along with people who manage production data and supplies.

## Why Holly Springs

Holly Springs has become one of the most active biotech-manufacturing locations in North Carolina. Genentech cited the area’s workforce, universities, infrastructure, and proximity to other life-sciences companies as reasons for locating there.

A plant of this size needs reliable utilities and contractors who know how to build specialized facilities. Nearby suppliers and community colleges can help the company find parts and train workers.

Genentech projected more than 500 manufacturing jobs and more than 1,500 construction jobs. Those figures describe different stages of the project. They don’t tell us how many people were already working there.

## Why expand before opening?

The size of Genentech’s investment also reflects a business decision. Drug companies need enough production capacity to supply existing products and future medicines. Building a facility closer to the company’s U.S. market can make supply chains more resilient and reduce dependence on a smaller number of production locations.

Expanding before production begins suggests that Genentech expects to need more capacity than it first planned. The company still has to finish construction and bring the equipment into service before it can meet those targets.

## What this means for the Triangle

The Triangle’s universities and research labs help develop medicines. A plant like this also creates demand for the technicians, engineers and suppliers needed to produce them in large quantities.

## Sources

- [Genentech’s U.S. investment overview, including the Holly Springs expansion](https://www.gene.com/about-us/investing-in-america)
- [North Carolina Biotechnology Center on Genentech’s $2 billion Holly Springs investment](https://www.ncbiotech.org/news/genentech-more-doubles-initial-holly-springs-investment-2b)
- [Genentech and Roche’s Holly Springs groundbreaking announcement](https://www.gene.com/media/press-releases/15074/2025-08-25/genentech-and-roche-break-ground-on-stat)
- [Genentech expanded-investment announcement](https://www.gene.com/media/press-releases/15096/2026-01-20/genentech-more-than-doubles-investment-i)`,
    sources: [
      { label: "Genentech’s U.S. investment overview, including the Holly Springs expansion", url: "https://www.gene.com/about-us/investing-in-america" },
      { label: "North Carolina Biotechnology Center on Genentech’s $2 billion Holly Springs investment", url: "https://www.ncbiotech.org/news/genentech-more-doubles-initial-holly-springs-investment-2b" },
      { label: "Genentech and Roche’s Holly Springs groundbreaking announcement", url: "https://www.gene.com/media/press-releases/15074/2025-08-25/genentech-and-roche-break-ground-on-stat" },
      { label: "Genentech expanded-investment announcement", url: "https://www.gene.com/media/press-releases/15096/2026-01-20/genentech-more-than-doubles-investment-i" },
    ],
  },
  {
    id: "64184",
    slug: "jetzero-greensboro",
    title: "JetZero Has Broken Ground. Now Comes the Hard Part.",
    name: "JetZero Greensboro",
    deck: "JetZero broke ground in June 2026. Its plans call for 14,500 jobs, with state payments tied to verified hiring and investment.",
    category: "Manufacturing & Aerospace",
    author: "Aadi Joshi",
    date: "August 20, 2026",
    estimatedReadTime: "4 minutes",
    tags: ["Greensboro","Manufacturing","Aerospace","JetZero"],
    contentStatus: "complete",
    markdown: `# JetZero Has Broken Ground. Now Comes the Hard Part.

*The Greensboro project could become North Carolina’s largest job commitment ever, but the startup still has to turn an ambitious aircraft design into a working business.*

**Category:** Manufacturing & Aerospace\x20\x20
**Author:** Aadi Joshi\x20\x20
**Date:** August 20, 2026\x20\x20
**Estimated read time:** 4 minutes\x20\x20
**Tags:** Greensboro, Manufacturing, Aerospace, JetZero\x20\x20

## Construction begins in Greensboro

JetZero broke ground in Greensboro on June 15, 2026, beginning work on what the company says will be an 8-million-square-foot aircraft-manufacturing and final-assembly campus on more than 600 acres.

JetZero plans to invest $4.7 billion and create roughly 14,500 jobs. If it meets that target, it would fulfill the largest job commitment in state history.

North Carolina Commerce tied the job commitment in Guilford County to a schedule extending to 2063. The state authorized up to about $1.018 billion in reimbursements under a Job Development Investment Grant, subject to annual verification of hiring and investment. It separately outlined up to $450 million for public infrastructure. The June 15 groundbreaking established that site work had begun. It did not establish how much of either amount would be paid.

The site is at Piedmont Triad International Airport, near other aerospace companies. JetZero has to develop a new commercial aircraft while building the factory to produce it.

## What JetZero is trying to build

The company’s planned aircraft is called the Z4. Instead of the traditional tube-shaped body with wings attached, the Z4 uses an all-wing, or blended-wing-body, design. JetZero says the shape could make the aircraft up to 50% more fuel efficient than today’s commercial jets.

The company has described the aircraft as having room for about 250 passengers and a range of up to 5,000 nautical miles. It expects first customer deliveries in the early 2030s.

At the time of the announcement, JetZero had yet to build a commercial fleet. The efficiency, capacity and delivery figures were company targets.

## Why the Triad was attractive

Greensboro has an airport, experienced manufacturers and nearby colleges. North Carolina A&T has highlighted its engineering programs and its role in preparing workers for the project.

The factory itself is also part of JetZero’s pitch. The company says it plans to use digital design tools, automation, and industrial AI to create what it calls a more flexible “smart factory.”

JetZero will have to meet safety and regulatory requirements while training workers and increasing production.

## Training workers

The proposed 14,500 jobs could include technicians, software developers and quality inspectors as well as engineers.

North Carolina’s community-college system has already committed to a customized workforce-training program for JetZero. The system says the program is valued at more than $30 million and is intended to help prepare workers as the company grows.

## What the groundbreaking establishes

If JetZero meets its targets, the factory could increase demand for housing, local suppliers and training across the Triad.

The groundbreaking confirms that site work began. It leaves two questions open. Will JetZero fill the 14,500 positions, and will airlines receive the Z4 on schedule?

## Sources

- [JetZero’s June 2026 Greensboro groundbreaking announcement](https://www.jetzero.aero/jetzero-breaks-ground-on-greensboro-factory)
- [North Carolina Commerce announcement on the original $4.7 billion project](https://www.commerce.nc.gov/news/press-releases/2025/06/12/governor-stein-announces-jetzero-selects-north-carolina-4-billion-airplane-manufacturing-hub)
- [North Carolina Community College System workforce-training announcement](https://www.nccommunitycolleges.edu/news/n-c-community-college-system-to-provide-ncedge-customized-training-for-jetzeros-4-7-billion-manufacturing-site/)
- [Governor's office groundbreaking record](https://governor.nc.gov/news/press-releases/2026/06/15/governor-stein-celebrates-jetzero-groundbreaking-launch-greensboro-airplane-makers-14500-job-project)`,
    sources: [
      { label: "JetZero’s June 2026 Greensboro groundbreaking announcement", url: "https://www.jetzero.aero/jetzero-breaks-ground-on-greensboro-factory" },
      { label: "North Carolina Commerce announcement on the original $4.7 billion project", url: "https://www.commerce.nc.gov/news/press-releases/2025/06/12/governor-stein-announces-jetzero-selects-north-carolina-4-billion-airplane-manufacturing-hub" },
      { label: "North Carolina Community College System workforce-training announcement", url: "https://www.nccommunitycolleges.edu/news/n-c-community-college-system-to-provide-ncedge-customized-training-for-jetzeros-4-7-billion-manufacturing-site/" },
      { label: "Governor's office groundbreaking record", url: "https://governor.nc.gov/news/press-releases/2026/06/15/governor-stein-celebrates-jetzero-groundbreaking-launch-greensboro-airplane-makers-14500-job-project" },
    ],
  },
  {
    id: "64185",
    slug: "river-district",
    title: "The River District Is No Longer Just a Rendering",
    name: "The River District",
    deck: "The first 318 apartments opened in West Charlotte as part of a planned 1,400-acre development.",
    category: "Real Estate & Development",
    author: "Aadi Joshi",
    date: "August 20, 2026",
    estimatedReadTime: "4 minutes",
    tags: ["Charlotte","Real Estate","Development","River District"],
    contentStatus: "complete",
    markdown: `# The River District Is No Longer Just a Rendering

*The opening of its first apartment community makes West Charlotte’s massive River District a real-world case study in how large developments come to life.*

**Category:** Real Estate & Development\x20\x20
**Author:** Aadi Joshi\x20\x20
**Date:** August 20, 2026\x20\x20
**Estimated read time:** 4 minutes\x20\x20
**Tags:** Charlotte, Real Estate, Development, River District\x20\x20

## The first apartments open

The River District began as a long-term plan for a community along the Catawba River in West Charlotte.

On June 4, 2026, Crescent Communities announced the opening of NOVEL River District, a 318-unit apartment community inside the larger development. It is the first multifamily property to open at The River District, a master-planned project Crescent describes as spanning about 1,400 acres in West Charlotte.

The first residents moved into one part of a project that could take years to build.

## Westrow, the first phase

NOVEL River District sits in Westrow, a planned 70-acre town-center area within the larger project. Crescent has described Westrow as a mix of homes, apartments, outdoor space, and eventually retail and other daily services.

Earlier phases focused on getting the basics in place: land preparation, roads, homes, and the first set of residential builders. In January 2025, Crescent announced that four homebuilders would develop the first residential phase, including 129 single-family homes and townhomes.

The long-term plan is much larger. The River District has been marketed as a mixed-use community with up to 2,300 single-family homes, 2,350 multifamily units, trails, greenways, a farm, and commercial space.

Those figures describe the development at its proposed size. The mix of homes, stores and offices can change as demand changes.

## Why real estate projects happen in phases

Large developments rarely appear all at once because the first pieces make later pieces possible. Developers need roads, utility access, drainage, land approvals, financing, and enough early residents to support businesses.

The first residents give retailers a local customer base. Whether it is large enough to support a particular store depends on how quickly nearby housing fills up.

The project has also started to attract commercial interest. In late 2025, Dash In announced plans to become the River District’s first commercial tenant after buying a three-acre site from Crescent Communities. The proposed location is expected to include a convenience store, food service, gas pumps, and a car wash.

The land purchase shows that Dash In was willing to invest. The store itself was still a proposal.

## When can the neighborhood support shops?

Developers group homes and businesses together so residents can reach services nearby and stores have a steady source of customers.

Parks and trails can make housing more attractive. Roads and utilities have to be in place before much of the neighborhood can open.

The challenge is timing. If housing arrives far before stores and services, residents may feel like they are living near a construction zone. If retail arrives before enough residents, businesses may struggle. Managing that sequence is one of the hardest parts of a project this large.

## How to judge progress

The first apartment opening confirms that Crescent delivered one part of its plan. Later phases still depend on financing, infrastructure, environmental approvals and local demand.

## Sources

- [Crescent Communities announcement on the opening of NOVEL River District](https://www.crescentcommunities.com/media/press/crescent-communities-celebrates-grand-opening-of-first-multifamily-development-at-the-river-district/)
- [The River District’s January 2025 residential-development update](https://www.theriverdistrict.com/news/home-construction-to-begin-at-the-river-district/)
- [WSOC-TV coverage of Dash In becoming the first announced commercial tenant](https://www.wsoctv.com/news/local/west-charlottes-river-district-gets-its-first-commercial-tenant/TAL4HYY6FRBSNIQDOXJDM4DMB4/)`,
    sources: [
      { label: "Crescent Communities announcement on the opening of NOVEL River District", url: "https://www.crescentcommunities.com/media/press/crescent-communities-celebrates-grand-opening-of-first-multifamily-development-at-the-river-district/" },
      { label: "The River District’s January 2025 residential-development update", url: "https://www.theriverdistrict.com/news/home-construction-to-begin-at-the-river-district/" },
      { label: "WSOC-TV coverage of Dash In becoming the first announced commercial tenant", url: "https://www.wsoctv.com/news/local/west-charlottes-river-district-gets-its-first-commercial-tenant/TAL4HYY6FRBSNIQDOXJDM4DMB4/" },
    ],
  },
  {
    id: "64189",
    slug: "jabil-rowan-county-ai-supply-chain",
    title: "Jabil’s Rowan County Plant Is a Supply-Chain Bet on the AI Boom",
    name: "Jabil Rowan County",
    deck: "Jabil planned to invest about $500 million. North Carolina used $264 million to calculate the potential incentive.",
    category: "Manufacturing & Supply Chain",
    author: "Aadi Joshi",
    date: "September 14, 2026",
    estimatedReadTime: "4 minutes",
    tags: ["Rowan County", "Jabil", "AI", "Supply Chain"],
    contentStatus: "complete",
    markdown: `# Jabil’s Rowan County Plant Is a Supply-Chain Bet on the AI Boom

*Jabil is not building a data center. It is planning to manufacture the equipment and systems that data-center customers need as computing demand rises.*

**Category:** Manufacturing & Supply Chain\x20\x20
**Author:** Aadi Joshi\x20\x20
**Date:** September 14, 2026\x20\x20
**Estimated read time:** 4 minutes\x20\x20
**Tags:** Rowan County, Jabil, AI, Supply Chain\x20\x20

## Jabil’s proposed plant

Jabil plans to make equipment for companies that operate data centers. The Rowan County project shows how spending on cloud computing can reach manufacturers in North Carolina.

On June 30, 2025, North Carolina announced that Jabil expects to create 1,181 jobs in Rowan County and invest about $500 million over several years in a manufacturing facility for cloud and AI data-center customers.

Companies hire Jabil to design and assemble products and manage production. Its sales depend in part on orders from companies expanding their computing capacity.

## What data centers need

Servers need housings, power supplies, cooling systems and networking equipment. Manufacturers have to produce those parts reliably in large quantities.

Jabil says demand for U.S. data centers is growing and plans to use the North Carolina plant to supply those customers.

New orders could also bring work to local contractors, logistics firms and utilities.

## How the state calculated the incentive

North Carolina approved a Job Development Investment Grant, or JDIG, for the project. The state said its formula used $264 million of Jabil’s investment and authorized potential reimbursements of up to about $11.25 million over 12 years.

The $500 million figure covers Jabil’s broader spending plan. The $264 million figure covers the investment the state used in its grant formula. A grant agreement can count only part of a company’s planned spending.

North Carolina Commerce says the Departments of Commerce and Revenue must verify that Jabil met the required hiring and investment targets before the state makes a JDIG payment.

## Why Rowan County was attractive

The project sits in a region with manufacturing experience, transportation access, and proximity to the Charlotte and Triad economies. Jabil already had three North Carolina locations when the Rowan County project was announced, according to the state.

Jabil’s existing operations may help it find local suppliers and workers. The company plans to hire manufacturing and engineering staff, which makes access to technical training important.

The state estimated that the planned jobs could generate more than $73 million in annual payroll. Actual payroll will depend on how many people Jabil hires and what it pays them.

## What would confirm the investment?

Construction and equipment installation would show that work had begun. Job postings show recruiting plans. Employee counts and the state’s grant reviews would provide stronger evidence of actual hiring.

## Sources

- [North Carolina Commerce announcement on Jabil’s Rowan County project](https://www.commerce.nc.gov/news/press-releases/2025/06/30/jabil-selects-rowan-county-nearly-1200-new-jobs-and-500-million-multi-year-investment)
- [Rowan Economic Development Council project summary](https://rowanedc.com/jabel-chooses-rowan-county-for-new-facility/)
- [ABC11 reporting on Jabil’s planned investment and job commitment](https://abc11.com/post/jabil-expansion-more-1000-jobs-500-million-investment-coming-rowan-county/16901115/)`,
    sources: [
      {
        "label": "North Carolina Commerce announcement on Jabil’s Rowan County project",
        "url": "https://www.commerce.nc.gov/news/press-releases/2025/06/30/jabil-selects-rowan-county-nearly-1200-new-jobs-and-500-million-multi-year-investment"
      },
      {
        "label": "Rowan Economic Development Council project summary",
        "url": "https://rowanedc.com/jabel-chooses-rowan-county-for-new-facility/"
      },
      {
        "label": "ABC11 reporting on Jabil’s planned investment and job commitment",
        "url": "https://abc11.com/post/jabil-expansion-more-1000-jobs-500-million-investment-coming-rowan-county/16901115/"
      }
    ],
  },
];
