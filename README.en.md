# AI Procurement Platform V2

[中文](README.md) · [Project overview in Chinese](overview.pdf) · [Offline demo](demo.html)

[![Support KK on Afdian](assets/support.svg)](https://afdian.com/a/kk16880813)

![Comparing three quotes for delivery within seven days](assets/cover.png)

**Would you pay 2.5% more for delivery seven days sooner?**

The platform helps buyers compare supplier quotes against a purchase request, check past deliveries and document the reasons for a sourcing decision. Reviewers can trace prices back to the original quote lines.

This repository presents a product walkthrough. Screenshots use the existing frontend with simulated API responses and fictional transactions. The application source code, business data and credentials remain private.

## One request, three offers

A buyer needs 200 four-flute carbide end mills, Ø6 × 50 mm, within seven days. The example uses CNY prices including 13% tax, identical payment terms and lead times that start on the same day and include shipping.

| Supplier | Unit price (CNY) | Total (CNY) | Lead time | Meets deadline |
| --- | ---: | ---: | ---: | --- |
| A | 48.00 | 9,600 | 12 days | No |
| **B** | **49.20** | **9,840** | **5 days** | **Yes** |
| C | 51.60 | 10,320 | 8 days | No |

B is the only supplier that meets the seven-day deadline. The buyer would pay CNY 240 more than A's quote for a seven-day reduction in lead time. If the deadline moves to day 12, A becomes the lowest-priced eligible option. The CNY 720 spread between the highest and lowest quotes does not establish realized savings.

Open the [interactive walkthrough](demo.html), select **Download raw file**, then open the saved HTML file in a browser. The slider filters the three offers by delivery deadline and then compares totals. The scoring view below considers other factors as well. The walkthrough and interface are in Chinese.

## How a buyer reviews a quote

1. **Check the source.** Select the original quote rows for one request line. Check specification and units, then compare amounts within the same currency, tax basis and tax rate.
2. **Check the scope.** The automatic comparison page draws on current offers for the selected material. These may span several sourcing rounds. Use the request comparison view to control exactly which quote lines are included.
3. **Review supplier history.** Inspect delivery and quality records before relying on a score. When the available history is insufficient, the interface retains price and delivery facts and withholds a full recommendation.
4. **Follow up.** Use the workbench to find pending approvals, open receipts and monthly order totals. Buyers and approvers remain responsible for the decision.

![Three illustrative supplier quotes grouped by currency and tax treatment](assets/demand-comparison.png)

![Illustrative current offers and supplier radar chart](assets/auto-compare.png)

[Supplier profiles](assets/supplier-profiles.png) · [Insufficient history](assets/limited-history.png) · [Procurement workbench](assets/dashboard.png)

## Architecture and scope

The React frontend uses Ant Design and ECharts. FastAPI handles business requests. PostgreSQL stores structured records and MinIO stores source files. The deployment configuration also includes Redis.

![Logical architecture of the procurement platform](assets/architecture.png)

## Proposed roadmap

| Priority | Proposed improvement | How to check it |
| --- | --- | --- |
| 1 | Make sourcing rounds and quote validity more visible. | Compare two rounds for the same item and check that unrelated offers stay out of scope. |
| 2 | Make reference prices easier to reproduce. | Recalculate each variance from a dated reference price and reconcile the total. |
| 3 | Evaluate an ERP import with synthetic records. | Validate unit mapping, duplicate detection and recovery from invalid rows. |

These are proposals with no release dates. The screenshots demonstrate frontend behavior with fixtures. They do not establish production readiness.

## Support

**[💜 Support development on Afdian](https://afdian.com/a/kk16880813)**

Help KK improve the public examples, walkthroughs and documentation. Check the amount and duration before confirming on Afdian. Contributions are voluntary and do not include a software license, custom work or a delivery commitment. Please use fictional examples when sharing feedback.
