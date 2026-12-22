---
title: "Brazil's tax reform in BI: your revenue series breaks in January 2027"
slug: "reforma-tributaria-serie-historica-receita"
pillar: "data"
date: "2026-12-22"
readMinutes: 7
excerpt: "PIS and Cofins leave the price and CBS is added on top. Without a data model fix, 2027 revenue in Brazil cannot be compared with 2026."
tldr: "Brazil's tax reform breaks the historical revenue series because, on January 1, 2027, PIS and Cofins, which were embedded in the price, give way to CBS, which is charged on top of it. The same sale can show up in BI as a 9.25% drop, a 0.3% increase or no change, depending on which field the report adds up. The fix is to make revenue net of taxes the comparable metric, store each tax per line item with effective dates, and publish a bridge between the two regimes. The structure has to last until 2033, because rates change several times along the way."
keywords: ["Brazil tax reform BI", "CBS 2027", "net revenue", "historical revenue series", "PIS and Cofins", "tax data modeling"]
---

**Brazil's tax reform** reaches the revenue report before it reaches any other dashboard in the company. On January 1, 2027, PIS and Cofins, two federal taxes on revenue, cease to exist and CBS, a value-added tax, starts being charged. The old taxes were embedded in the price; the new one is added on top and shown separately on the invoice. The revenue that BI adds up every month changes composition overnight, even if the business sells exactly the same.

The math is simple. In a company that bills R$10 million a month with 9.25% of PIS and Cofins embedded and keeps the net value of its sales, the pre-tax value field starts showing R$9.075 million. That is R$925,000 gone from the chart without a single lost customer, and someone will have to explain it in the first results meeting of the year.

## What changes in revenue on January 1, 2027

The [Brazilian federal revenue service's CBS guide](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/) (in Portuguese), published this month, sums up the switch. PIS and Cofins are abolished, and IPI, the tax on manufactured goods, goes to zero for almost all products. The standard CBS rate in 2027 is 10.4%: the Senate set the reference rate at 10.5%, and the law deducts 0.1 points to make room for IBS, the state and municipal counterpart, which starts at 0.1%. ICMS and ISS, the current state and municipal taxes, stay as they are until 2028.

For anyone who looks after data, the rate matters less than where the tax appears. **An embedded tax** is part of the price itself: in a R$100 sale, a portion is already tax. **A tax charged on top** is added to the price: a R$100 service produces an invoice of R$110.50 with CBS and IBS.

Accounting follows the same distinction. [Technical Guidance No. 1/2026 from Brazil's Federal Accounting Council](https://www.reformatributaria.com/wp-content/uploads/2026/07/CFC_Orientacao_Tecnica-1.pdf), which is not binding, says IBS and CBS do not pass through the revenue account and go straight to liabilities. PIS and Cofins did the opposite: they entered gross revenue and left as a deduction. The "gross revenue" line keeps its name and starts measuring something else.

## The same sale tells three different stories

Consider a company under the non-cumulative regime that sold at R$100, with 9.25% of PIS and Cofins embedded. After those two taxes, R$90.75 remained. In 2027 it decides to keep exactly that net amount. The example leaves ICMS and ISS out to isolate the effect.

1. **A report that adds up the invoice total.** It goes from R$100 to R$100.28, because R$90.75 plus 10.5% of CBS and IBS gives that total. Revenue appears to grow 0.3%.
2. **A report that adds up the value before on-top taxes.** It goes from R$100 to R$90.75. Revenue appears to fall 9.25%.
3. **A report that adds up revenue net of taxes.** It stays at R$90.75 in both years. The change is zero, and it is the only one of the three that describes what happened to the business.

> When a tax changes place, revenue changes its number without the company selling anything different.

Margin suffers the same distortion. If the cost of that sale is R$60, gross profit is R$30.75 in both years. Divided by the old gross revenue, that is 30.8%. Divided by the 2027 pre-tax value, it is 33.9%. A dashboard that calculates margin on gross revenue will show a three-point improvement nobody earned.

There is also the case where the price really changes. If the company keeps its R$100 price list and adds CBS and IBS on top, the customer now pays R$110.50 and net revenue rises 10.2%. That is a price increase, and the report has to be able to separate it from the tax effect. The percentage also varies by regime: under the cumulative one, with 3.65% embedded, the apparent drop in the second report is 3.65%.

## Where the old number is hiding in the platform

The biggest risk sits in constants someone wrote years ago and nobody documented. A `* 0.9075` in a SQL transformation, a Power BI measure that deducts 9.25%, a calculated field in Tableau, a commission spreadsheet. All of them keep running in January without a single error, and all of them start deducting a tax that no longer exists.

The second point is where the value comes from. The CRM usually records the opportunity at the negotiated value, the ERP at the invoice value, and each integration picked one of the two. While the tax sat inside the price, the difference was tolerable. With CBS on top, [the integration between Salesforce and the ERP](/blog/en/integracao-salesforce-erp.html) has to declare whether the value travels with or without tax, otherwise pipeline and billing stop reconciling.

The third is everything that learns from history. Sales forecasts, anomaly alerts, average-ticket segmentation and churn models that use declining spend all treat the January step as customer behavior. The model does not know the law changed unless the data says so.

Finally, 2026 needs care of its own. This year's invoices already carry CBS at 0.9% and IBS at 0.1%, with no charge for companies that meet the reporting obligations. These are test values. Deducting them from 2026 revenue in BI, without agreeing it with accounting, creates a second distortion in the very year that serves as the comparison base.

## Six steps to keep the series comparable

The order matters, because the first two get harder once the year turns.

1. **Freeze 2026 with the old definition.** Keep a copy of the close under the rules in force, so the number already reported can be reproduced later.
2. **Hunt for the constants.** Search for 9.25, 3.65, 0.9075 and 0.9635 in SQL, dbt, BI measures and spreadsheets. Each occurrence becomes an item with an owner.
3. **Make revenue net of taxes the comparable metric.** It crosses the switch without an artificial step. Register the formula in the [semantic layer, with a single name, owner and calculation](/blog/en/camada-semantica-agente-pergunta-certa.html), and rename the others: "invoice total" and "gross revenue (regime through 2026)" keep anyone from adding the two together.
4. **Store each tax per invoice line item.** PIS, Cofins, ICMS, ISS, IPI, CBS and IBS in their own records, with base, rate and amount read from the tax document. Recalculating from the standard rate fails, because some items have a zero rate and others a 60% reduction.
5. **Treat the tax rule as a dimension with effective dates.** Start date, end date, regime and classification. It is the classic use of [history in dimensional modeling](/blog/en/modelagem-dimensional-2026.html), and it avoids editing code with every rate change.
6. **Publish the bridge.** Throughout 2027, every year-over-year comparison should break the change down into volume, price, mix and tax effect. The fourth component is what prevents the wrong discussion in the meeting.

Targets, commissions and contracts with revenue triggers deserve the same review. A 10% growth target on gross revenue, set in 2026, can become almost unreachable or meet itself, depending on which field the dashboard adds up and on the pricing decision.

## Why the fix has to last until 2033

January 2027 is the first break in a sequence. The Senate reviews the CBS reference rate every year until 2033. From 2029 to 2032, ICMS and ISS fall to 90%, 80%, 70% and 60% of their current rates while IBS rises, and in 2033 both cease to exist. Each step moves another portion of the price from inside to outside.

Some rules are also in dispute. The state of Espírito Santo concluded, in [Normative Opinion No. 770 of November 2026](https://www.legisweb.com.br/legislacao/?id=504840), that CBS and IBS enter the ICMS tax base from 2027. São Paulo answered along the same lines, and [some tax lawyers contest it](https://conjur.com.br/2026-set-09/inclusao-de-ibs-cbs-na-base-do-icms-e-limites-da-interpretacao-fiscal/) because no complementary law provides for it. The data team does not settle that question, but it needs a model that accepts either answer without rewriting the pipeline.

Anyone who fixes only the constant will repeat the work in 2029 and every year after. Our estimate, for a mid-sized company with a centralized sales model, is three to six weeks to do the six steps once. Accounting policy and tax classification are defined with the accountant; the data team's job is to make sure the chosen definition is the same in every report.

## Questions that keep coming back

Three questions come up in almost every conversation about the tax reform and revenue reports.

## Does company revenue fall in 2027 because of CBS?

Net revenue does not fall because of the switch itself. What can fall is the number shown in gross revenue reports, because PIS and Cofins are no longer embedded in the price and CBS does not enter revenue. If the company keeps the net value of the sale, revenue net of taxes stays the same.

The real result depends on the pricing decision, the credits used on purchases and the tax regime. Those three effects should appear separately in the comparison.

## Which metric should I use to compare 2026 with 2027?

Revenue net of sales taxes is the safest metric for comparing the two years. It excludes PIS and Cofins in 2026 and excludes CBS and IBS in 2027, so it measures what stayed with the company under both regimes.

Gross revenue and invoice total remain useful for reconciliation, as long as they carry their own names and are not compared directly across the two years.

## Do I need to recalculate historical revenue under the new rules?

There is no need to rewrite history. The recommended path is to preserve the values reported through 2026, add net revenue as a parallel metric for earlier years and publish the bridge between the two. Rewriting the past with the CBS rate creates revenue that never existed and prevents reconciliation with accounting.
