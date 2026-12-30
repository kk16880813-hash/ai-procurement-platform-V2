# ![AI Procurement Platform V2 · Only B offers delivery within seven days](assets/case-en.png)

**[Live demo ↗](https://kk16880813-hash.github.io/ai-procurement-platform-V2/)**　·　[中文](README.md)　·　[Project PDF](overview.pdf)　·　[Features and roadmap](FEATURES.md)　·　[Support KK](https://afdian.com/a/kk16880813)

**AI Procurement Platform V2** helps buyers match supplier quotes to a single request, compare tax-inclusive totals and lead times, and inspect delivery records. Reviewers can trace the sourcing decision back to individual rows in the original offers.

> This repository contains a walkthrough and documentation. The screenshots show the actual frontend using fictional transactions, suppliers and scores. The core application and business records remain private.

## Why pass on the lowest bid?

A buyer needs **200 four-flute carbide end mills** (Ø6 × 50 mm) within **seven days**. Prices include 13% tax. Payment is due 30 days after acceptance. Assume enough stock, the same start date and transport included in each lead time.

| Supplier | Unit price | Total (CNY) | Lead time | Timing |
| :--- | ---: | ---: | ---: | :--- |
| A | 48.00 | 9,600 | 12 days | 5 days late |
| **B** | **49.20** | **9,840** | **5 days** | **2 days early** |
| C | 51.60 | 10,320 | 8 days | 1 day late |

**Note for approval**　Confirm B’s stock and delivery commitment first. Only B meets the deadline. Its premium over A is CNY 1.20 per unit, or **CNY 240 (2.5%)** for the order. The quoted lead time is seven days shorter. Reconsider A if delivery on day 12 is acceptable.

<details>
<summary><b>What changes if the deadline moves to day 4, 8 or 12?</b></summary>

| Deadline | Eligible | Next check |
| --- | --- | --- |
| Day 4 | None | Ask about partial deliveries, available quantities and rush fees. |
| Day 8 | B and C | B costs CNY 480 less and is three days faster. Verify quality and payment terms. |
| Day 12 | A, B and C | A costs CNY 240 less than B. Confirm full delivery by the deadline. |

The CNY 720 spread is the difference between the highest and lowest quotes. Calculating realized savings requires an agreed reference price, transaction price and actual quantity.

</details>

<details>
<summary><b>Which quote rows would a reviewer check?</b></summary>

In the [request comparison screen](assets/demand-comparison.png), locate item DEMO-M06 on request DEMO-PR-202. Check row 5 on each of DEMO-Q-301, DEMO-Q-302 and DEMO-Q-303 for suppliers A, B and C respectively.

Match specifications, quantities, units and tax treatment before calculating the premium. Here, (49.20 − 48.00) × 200 = CNY 240.

</details>

**[Try the live demo](https://kk16880813-hash.github.io/ai-procurement-platform-V2/)** to adjust the deadline from 1 to 14 days and copy the resulting decision note. No sign-in is required. For offline use, open the [downloadable walkthrough](demo.html), select **Download raw file** and open the saved HTML in a browser. The demo, PDF and detailed documentation are in Chinese.

## How buyers review the evidence

![Automatic comparison, including prices, lead times and a simulated supplier assessment](assets/auto-compare.png)

**Why can A’s quote appear alongside a recommendation for B?** The selected document identifies the material. The comparison includes current offers for that material across suppliers. In this example B scores 86.67. A buyer must still confirm the terms and obtain approval.

| Question | Where to check |
| --- | --- |
| Do the quotes match this request? | [Request comparison](assets/demand-comparison.png) shows source lines, taxes and validity dates. Material-level comparisons may span sourcing rounds. |
| Was B on time for all 16 recorded deliveries? | [Supplier profiles](assets/supplier-profiles.png) show record counts. Compare promised dates with actual receipt dates to calculate on-time performance. |
| Is there enough history to recommend a supplier? | [Limited history](assets/limited-history.png) shows current quotes and lead times but withholds the overall recommendation. |
| Which actions are pending? | [Workbench](assets/dashboard.png) shows pending approvals, orders to send and receipts to follow up. Check the due date before marking a receipt late. |

<details>
<summary><b>System architecture and proposed improvements</b></summary>

![Logical system architecture](assets/architecture.png)

The React frontend uses Ant Design and ECharts. FastAPI serves business requests, PostgreSQL stores structured records and MinIO stores source documents. The deployment configuration includes Redis.

Proposed improvements cover sourcing-round filters, reference price traceability and ERP field mapping. See [features and acceptance criteria](FEATURES.md) for details. No delivery dates have been set.

</details>

## Feedback and support

[![Support KK on Afdian](assets/support.svg)](https://afdian.com/a/kk16880813)

[Share a purchasing problem on GitHub Issues](https://github.com/kk16880813-hash/ai-procurement-platform-V2/issues). Use fictional data to describe the request, constraints and expected outcome. Keep real orders, supplier information and credentials private.

[Support development on Afdian](https://afdian.com/a/kk16880813). Contributions are voluntary. Check the amount and duration before confirming. Sponsorship does not include a source license, custom work or a delivery commitment.
