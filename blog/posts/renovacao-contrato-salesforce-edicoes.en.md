---
title: "Salesforce contract renewal: cutting licenses can raise your bill"
slug: "renovacao-contrato-salesforce-edicoes"
pillar: "sf"
date: "2026-12-29"
readMinutes: 7
excerpt: "Salesforce's standard contract allows re-pricing when you cut licenses at renewal. The math, the new editions and what to get in writing."
tldr: "A Salesforce contract renewal is a negotiation over unit price, because the standard agreement allows the per-user rate to be recalculated when volume or term length goes down. A company that cuts 20% of its licenses loses the entire saving if the unit price rises 25%. Since September 2026, Core, Advanced and Max have replaced Enterprise and Unlimited on the public price list, and Salesforce says pricing for existing customers is unchanged. The protection has to sit in the order form: unit price, a cap on increases and the right to stay on the current edition."
keywords: ["Salesforce contract renewal", "Salesforce Core Advanced Max", "Salesforce price increase", "Salesforce license negotiation", "legacy Enterprise Edition", "Salesforce order form"]
---

A **Salesforce contract renewal** usually starts with the question of how many licenses to cut. It is a good start with a trap in it: under the standard agreement, renewing with fewer users or for a shorter term lets Salesforce reset the unit price without regard to what you paid before. The discount you won on the first purchase can leave together with the idle licenses.

The math shows the size of the risk. A company that pays for 100 licenses and renews 80 saves 20%, as long as the price per user stays put. If it rises 25%, the saving is gone. Beyond that, the company pays more to have less.

## What the standard contract says about renewal

The rules are in [Salesforce's public Main Services Agreement](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf), in the version updated on October 15, 2026. Your contract may follow an earlier version or carry negotiated clauses, and the order form, the signed document with quantities and prices, prevails on several of these points. Read both with legal before the first meeting.

1. **Automatic renewal.** Without written notice from either party at least 30 days in advance, the subscription renews for another year. Email counts as notice.
2. **Promotional pricing.** Subscriptions with promotional or one-time pricing renew at the list price in effect, unless the order form says otherwise.
3. **Lower volume or shorter term.** If quantity or duration decreases from the prior term, the price is reset without regard to the old unit price.
4. **No reduction midway.** The contracted quantity cannot go down during the term. An idle license discovered in March is paid for until expiry.
5. **Additions at the same price.** Licenses added during the term follow the unit price already contracted, prorated for the time remaining, unless the order form provides otherwise.

The third item is the least remembered and the one that changes strategy the most. It also covers duration: anyone coming off a three-year contract who wants to renew for one year should ask, in writing, what happens to the price.

## The math of cutting licenses

Take a company with 100 Enterprise licenses, a $175 list price and a 30% discount. It pays $122.50 per user per month, or $147,000 a year. The example is ours, with a hypothetical discount, so you can swap in the numbers from your own order form.

An internal review finds 20 unused licenses. With the price held, the remaining 80 cost $117,600, a saving of $29,400. If the renewal goes back to the $175 list price, the same 80 licenses cost $168,000. That is $21,000 more than the company was paying for 100.

The break-even sits at $153.13 per user, which is the same as watching the discount fall from 30% to 12.5%. To find yours, divide today's annual spend by the quantity you intend to renew, then by 12. Any offer above that figure cancels the cut.

> Cutting licenses without locking the unit price hands Salesforce the chance to rewrite your discount.

None of this is a reason to renew ghost users. Redress Compliance, a licensing consultancy that sells this kind of negotiation, reports [between 12% and 20% of licenses inactive or duplicated](https://redresscompliance.com/salesforce-sales-cloud-negotiation) across the 30 to 40 renewals it analyzed. There is usually something to cut. It just needs to reach the table together with the unit price, in the same sentence.

## Core, Advanced and Max: what changes for existing customers

On September 3, 2026, Salesforce [announced three new editions](https://www.salesforce.com/news/stories/salesforce-simplifies-editions-2026/) and began calling Enterprise and Unlimited legacy. Core costs $195 per user per month, Advanced $395 and Max $550. Against the previous list prices of $175 and $350, Core sits 11% above Enterprise and Advanced 13% above Unlimited. Max keeps the price of the former Agentforce 1.

The same announcement states that pricing for customers already on legacy editions is unchanged. It does not say how long those editions can be renewed or have users added. That gap is the point to settle by contract, because a promise in a press announcement does not travel with your purchase order.

The new edition can pay off, depending on what you already buy separately. Core includes Premier Success, Slack Business+, Tableau Next and 500,000 Flex Credits per year for the org. Redress puts standalone Premier at 30% of net license fees. At list, Enterprise plus Premier would come to $227.50, above Core's $195. A company that buys none of those items pays 11% more for features it still has to learn to use.

A fair comparison uses your own discounted price. In the earlier example, $122.50 plus 30% for Premier gives $159.25. Core only breaks even if it comes with a discount of at least 18%.

## Agent usage is now a renewal item

On December 2, Salesforce published [how it will charge for access by AI agents](https://www.salesforce.com/news/stories/agents-pricing-packaging-update/), including those from other vendors. Each licensed user gets a monthly allowance of actions, pooled across the company: 500 on Enterprise and Unlimited, 5,000 on Core and Advanced, 12,500 on Max.

The tenfold difference will be a sales argument for switching editions. Measure before accepting it. A company with 100 Enterprise licenses has 50,000 actions a month, and plenty of operations do not yet know whether they use one thousand or one hundred thousand. Metering has not started, and Salesforce promises at least 30 days' written notice, which leaves time to find the number.

The allowance applies to personal agents, which sign in with an employee's identity. Agents that act for the whole company consume Flex Credits from the first action, at $0.01 for a standard action and $0.10 for an advanced one. It is an extra layer on top of [the pricing models Agentforce already had](/blog/en/agentforce-pricing-seis-modelos.html), and the budget needs to keep the two apart.

## Seven steps to prepare the renewal

We recommend starting six months before expiry. The figure is our estimate, and the reason is simple: with little time, the notice deadline arrives before the analysis does.

1. **Gather the documents.** Every active order form, with end date, unit price and special clauses. Companies with more than one org often have misaligned expiry dates, one of the costs to weigh in the [decision to consolidate or separate orgs](/blog/en/multi-org-salesforce-consolidar-orgs.html).
2. **Mark the notice date.** A contract that expires on January 31 requires notice by January 1, a holiday. Work with an internal date 60 days before expiry.
3. **Measure real usage.** List who has not logged in for 90 days and deactivate those who left. Freezing a user blocks access but does not release the license.
4. **Calculate the break-even price.** Run the math above for each product you intend to reduce.
5. **Ask for two scenarios in writing.** Renewal on the current edition and migration to the new one, priced line by line. Without the first, there is no way to judge the second.
6. **Trade value for price.** A longer term, a new product or a planned expansion are bargaining chips. The [migration from CPQ to Revenue Cloud](/blog/en/migrar-salesforce-cpq-revenue-cloud.html), if already in your plan, is worth more inside this conversation than six months later.
7. **Put it in the order form.** A cap on increases at the next renewal, unit price held up to a given percentage of reduction, and the right to add users on the current edition for the whole term.

Salesforce's fiscal year ends on January 31, and quarter-end tends to favor the buyer. The date only helps those who arrive with the analysis done. For everyone else, it works as pressure to sign quickly.

The 6% average increase [applied in August 2025](https://www.salesforce.com/news/stories/pricing-update-2025/) to Enterprise and Unlimited editions shows that the price list moves. A cap clause costs little while you have not yet signed, and it is what decides how much the next renewal will cost.

## Questions that keep coming back

Three questions come up when the renewal offer reaches the finance team.

## Do I have to move from Enterprise to Core at renewal?

Salesforce's announcement does not set out a mandatory migration and states that pricing for existing customers on legacy editions is unchanged. It also does not guarantee how long those editions can be renewed or expanded.

Ask for a renewal offer on the current edition, and include in the order form the right to add users to it for the whole term.

## Can I reduce the number of Salesforce licenses mid-contract?

Under the standard agreement, quantity cannot decrease during the term. The reduction happens at renewal, and at that point Salesforce can reset the unit price.

That is why the cut should be negotiated together with the price. Divide current annual spend by the new quantity and by 12: that is the highest monthly price per user at which the reduction does not cost you more.

## How far in advance must I give notice to stop automatic renewal?

The standard agreement requires written notice at least 30 days before the subscription ends, and accepts email. Without it, the renewal runs for another year.

Check the deadline in your order form, which may differ, and use an internal date of 60 days. For full preparation we recommend about six months, which is our own estimate.
