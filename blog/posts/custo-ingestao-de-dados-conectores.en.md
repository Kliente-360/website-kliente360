---
title: "Data ingestion cost: the same table has three different prices"
slug: "custo-ingestao-de-dados-conectores"
pillar: "data"
date: "2026-12-30"
readMinutes: 7
excerpt: "Data ingestion cost depends on what the connector meters: changed rows, volume or machine time. See the math and how to choose for each source."
tldr: "Data ingestion cost depends on the unit the connector charges for: distinct rows changed in the month, volume moved or compute time. A table of 200,000 contacts can cost about US$10 or US$401 a month with the same vendor, depending on whether a job rewrites the rows and history is switched on. Since 2026 Fivetran also charges for deletes, while Databricks offers a free daily allowance on managed connectors. The choice should be made source by source, after measuring how many rows really change."
keywords: ["data ingestion cost", "data connectors", "Fivetran MAR", "Airbyte pricing", "Lakeflow Connect", "managed ELT"]
---

**Data ingestion cost** is what a company pays to copy its CRM, ERP, advertising and application databases into the data platform. It depends less on the size of the table than on the unit the connector meters. Some vendors charge per changed row, some per volume, and some for the time a machine stays on.

A small calculation shows the difference. A table of 200,000 contacts, of which 10,000 change in the month, costs about US$10 on a connector priced per row. If a weekly job rewrites one field on every contact and history is switched on, the same table goes past US$400. Nobody bought anything new between one invoice and the next.

## What each connector meters before it charges

Three meters dominate the market, and each rewards a different behavior. We checked the rules below on the vendors' official pages on December 30, 2026.

1. **Monthly active rows.** Fivetran charges by MAR, or monthly active rows. [Each distinct row counts once a month](https://fivetran.com/docs/usage-based-pricing), even if it syncs thirty times. The initial load is free, and so are rows that are read again unchanged.
2. **Volume moved.** Airbyte, in its volume-priced cloud version, uses [6 credits per million rows for APIs and 4 credits per GB for databases and files](https://docs.airbyte.com/platform/cloud/managing-airbyte-cloud/manage-credits). In a full refresh, every row read is charged, whether it changed or not.
3. **Compute time.** Databricks, Snowflake and Google charge for the processing their own connectors use. In BigQuery, paid connectors are metered in slot-hours, with [an upper bound Google estimates at US$1.20 per hour of transfer](https://cloud.google.com/bigquery/pricing) in the Iowa region.

Frequency illustrates the contrast well. Moving a table from daily to hourly sync barely changes the bill on the first meter, because the row has already been counted. On the third, every extra run occupies a machine. A saving that works under one contract may have no effect under another.

## The math for a table of 200,000 contacts

Fivetran does not publish a single rate per million rows. It publishes [four monthly price examples on the Standard plan](https://www.fivetran.com/pricing), for companies with up to 200 employees. All four fit the same formula: a fixed US$5 per connection plus roughly US$495 per million active rows, up to the first million. The formula is our own inference, useful for estimating the order of magnitude before you ask for a quote.

Applied to a connection that loads only the contacts table, it gives three results:

1. **Real changes only.** Ten thousand contacts changed in the month cost the fixed US$5 plus US$4.95, or US$9.95.
2. **A job rewrites every contact.** A routine recalculates a score or stamps the last-checked date on each record. That makes 200,000 active rows, and the bill goes to US$104.
3. **The same job, weekly, with history on.** In the mode that keeps every version of a row, each change counts. Four runs generate 800,000 active rows and US$401.

The second and third cases bring no new information to most reports. The connector correctly records that the row changed; it has no way of knowing the change was irrelevant.

> The ingestion invoice measures how much the source moves, and almost never how much new data arrived.

The volume meter punishes a different habit. The same table, read in full every day, adds up to 6 million rows a month and uses 36 credits on Airbyte. Read incrementally, with 10,000 changes, it uses 0.06 credits. The entry plan costs US$20 and includes 5 credits, so the full refresh alone already forces a change of plan.

## What changed in 2026 and shows up at your next renewal

Fivetran changed three rules, described on its [official pricing updates page](https://fivetran.com/docs/usage-based-pricing/pricing-updates/2026-pricing-updates). Deletes now count as paid active rows, so do repeated changes in history mode, and each standard connection with up to one million paid active rows has a minimum charge, US$5 on the Standard plan.

Customers paying monthly have felt this since January 1, 2026. For annual contracts signed after March 1, 2025, the rules arrive at renewal. If yours has not renewed yet, the current invoice is no basis for the next budget. Purging 500,000 old CRM records, for example, would cost close to US$253 that month under the same formula.

In the opposite direction, the platforms have started using ingestion as a way in. Since April, Databricks has given each workspace [100 free DBUs a day for managed connectors](https://databricks.com/blog/accelerate-business-insights-lakeflow-connect-now-free-tier) to applications and databases. A DBU is its unit of processing. The company estimates that the allowance covers up to 100 million records a day, varying with the workload.

It is a good offer for anyone already running there, and it calls for the same reading we gave to [what zero-ETL solves and what it ties down](/blog/en/zero-etl-mito-ou-realidade.html): the free connector writes only to that platform. The price of ingestion falls and the cost of leaving rises.

## Where compute pricing hides the fixed cost

Charging for machine time looks simpler, and often works out cheaper for a large table with many changes. The thing to watch is what stays on without doing any work.

In Snowflake's Openflow, [the management pool keeps running and charging](https://docs.snowflake.com/en/user-guide/data-integration/openflow/cost-spcs) even with no active connector. Database connectors with change capture also use a warehouse, and loading is billed separately. On Databricks, database connectors depend on a gateway running on classic compute, with its own charge. The pricing page does not say whether the daily allowance covers that gateway, so it is worth asking in writing.

Infrastructure that is always on costs the same for ten busy tables or three hundred idle ones. With a few small sources, per-row pricing tends to win. With a transactional database that changes millions of rows a day, the advantage usually reverses.

Then there is the connector built in-house, which disappears from the invoice and reappears in the calendar. If each one takes four hours a month between API changes, failures and reprocessing, ten connectors take 40 hours, a quarter of an engineer. The four hours are our assumption; replace them with your team's number.

## Six steps to reduce data ingestion cost

The order puts measurement before negotiation, because a discount on an unnecessary row is still spending.

1. **Rank tables by consumption.** The vendor's usage dashboard shows rows, volume or time per connection. Start with the ten largest.
2. **Compare active rows with useful rows.** For each of the ten, count how many records changed in fields that some report uses. A large gap points to a job that rewrites everything.
3. **Fix it at the source.** Make the routine write only when the value changes. It is a small adjustment in the CRM or ERP, and it lowers the bill on any of the three meters, as long as the load is incremental.
4. **Turn history on only where someone asks about the past.** Opportunity stage and price justify it. A last-synced date does not.
5. **Match frequency to the decision.** Where the meter is machine time, cadence weighs on the bill, and the [latency the decision requires](/blog/en/dado-em-tempo-real-streaming-ou-batch.html) is the yardstick for setting it.
6. **Test the alternative on one source.** Run both connectors in parallel for a full month, compare cost and row counts, and only then decide on the rest.

The destination belongs in the same spreadsheet. Every row that arrives still has to be written, transformed and queried, and those stages belong to [data warehouse FinOps](/blog/en/custo-data-warehouse-finops-de-dados.html). A daily full refresh is paid for twice: in the connector and in the processing that follows.

Using two meters at once is a legitimate answer. Applications with few changes stay on per-row pricing, the transactional database moves to compute, and the team documents the reason for each choice. A company that knows the change rate of its ten largest tables arrives at renewal discussing its own consumption, and the vendor has to respond to that number.

## Questions that keep coming back

Three questions come up when the ingestion invoice grows and the company has not connected anything new.

## Why did our Fivetran bill go up if the data volume is the same?

The bill goes up because charges follow the rows changed in the month rather than the size of the tables. A job that rewrites one field on every record activates the whole table, even with no new data.

Check the 2026 rules as well: deletes and repeated changes in history mode now count, and each standard connection of up to one million paid active rows has a minimum charge. On an annual contract signed after March 1, 2025, they arrive at renewal.

## Is it worth replacing a paid connector with the data platform's free one?

It is worth it when the source is on the list of managed connectors, the company has already decided to stay on that platform and consumption fits the allowance. Under those conditions, the saving is direct.

Before switching, confirm what falls outside the allowance, such as the database gateway and processing at the destination. Run both in parallel for a month, on a single source.

## Is it cheaper to build your own data connector?

Rarely for common applications, because maintenance continues after delivery. At four hours a month per connector, our assumption, ten connectors take a quarter of an engineer's time.

Building your own makes sense when no ready-made option exists for the system, or when volume is high and the source is stable. In both cases, decide who answers for it before it goes into production.
