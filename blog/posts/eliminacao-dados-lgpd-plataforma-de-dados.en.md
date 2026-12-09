---
title: "LGPD data deletion: a DELETE does not remove data from the platform"
slug: "eliminacao-dados-lgpd-plataforma-de-dados"
pillar: "data"
date: "2026-12-09"
readMinutes: 7
excerpt: "DELETE flags the row, but the data lives on in snapshots, time travel and copies. How to honor LGPD deletion requests on a data platform."
tldr: "Deleting personal data on a modern data platform takes three steps: delete the row, purge the old versions that the table format and the warehouse keep, and reach the copies outside the main table. Delta Lake, Apache Iceberg, Snowflake and BigQuery keep deleted data for days in time travel, snapshots and fail-safe, so a DELETE alone does not solve it. With data subject rights ranked first on Brazil's ANPD enforcement map for 2026–2027, deletion has to become a pipeline routine with a measured deadline, not a manual ticket."
keywords: ["LGPD data deletion", "right to erasure", "personal data in the data lake", "time travel", "Delta Lake VACUUM", "crypto-shredding"]
---

**Personal data deletion** is the LGPD right that looks easiest to honor and is the hardest to prove. The data subject asks, legal forwards the request, someone runs a `DELETE` in the CRM and in the warehouse, and the ticket is closed. But the modern data platform was designed precisely not to lose anything: it keeps versions, lets you go back in time, replicates for disaster recovery. The deleted data is still there, for days or weeks, in places a `DELETE` does not reach.

This is no longer a technical detail. In December 2025, Brazil's data protection authority (ANPD) approved its Priority Topics Map for enforcement in 2026–2027, and **data subject rights** come first, with 40 planned actions. As we showed when covering [how the ANPD enforces even without a new law](/blog/en/anpd-fiscalizacao-ia-brasil.html), the agency does not need new regulation to demand what the LGPD already says.

## What the LGPD requires, and what it leaves out

Article 18 of the LGPD gives data subjects the right to request deletion of data processed on the basis of consent. Article 16 says that, once processing ends, data must be deleted, with exceptions: compliance with a legal or regulatory obligation, study by a research body, transfer to a third party under the law, and exclusive use by the controller with anonymized data.

Two practical consequences follow. First, not every request becomes a deletion. Invoices, contracts and records required by a regulator stay, and what you do is block their use for other purposes. Second, the law sets no deadline for deletion. Article 19 gives 15 days for a complete response to access requests, and the specific regulation on data subject rights is still on the ANPD's regulatory agenda. Until it comes out, a reasonable deadline and the ability to prove compliance are what count in an inspection.

This is where the problem changes owners. The DPO decides **what** to delete. The data team answers **how** and **by when**, and most teams have never measured how long deleted data survives on their own platform.

## Why a DELETE does not erase the data

**Logical deletion** flags the record as removed; **physical deletion** removes the bytes from storage. Modern data platforms do the first immediately and postpone the second on purpose, because old versions serve audit, recovery and reproducible queries.

The default behavior of the main platforms:

1. **Delta Lake (Databricks).** With *deletion vectors* enabled, `DELETE` only flags rows as removed; the original files remain in storage. Databricks documentation says to run `REORG TABLE ... APPLY (PURGE)` and then `VACUUM`. By default, removed files stay available for time travel for 7 days, and table history is kept for 30 days.
2. **Apache Iceberg.** In *merge-on-read* tables, a delete writes delete files next to the data. The data only goes away when files are rewritten (compaction) and old snapshots expire. The default expiry is 5 days, and orphan files need separate cleanup. As we wrote about [Iceberg winning the table format dispute](/blog/en/apache-iceberg-table-format-lakehouse.html), running the format is the job of whoever runs the lakehouse.
3. **Snowflake.** Permanent tables have 1 day of Time Travel by default (up to 90 days on Enterprise edition) and, after that, 7 days of *Fail-safe*, during which only Snowflake itself can recover the data. Customers cannot shorten Fail-safe on a permanent table.
4. **BigQuery.** The time travel window is configurable between 2 and 7 days (7 by default), followed by 7 days of fail-safe.

> On a modern data platform, deleting is instant. Forgetting only happens when someone configures the purge.

Adding up the windows, a record deleted from a Snowflake table with 90 days of Time Travel can survive for 97 days. In a Delta table with no scheduled `VACUUM`, there is no limit at all: it stays until someone remembers to clean up.

## The copies nobody inventoried

The main table is the easy part. Personal data that enters the platform spreads across layers that rarely show up in the DPO's data map:

- **Raw layer.** JSON or CSV files that ingestion drops into storage before the first transformation, often kept "for reprocessing".
- **Event queues and logs.** Kafka topics retain messages for 7 days by default, and some teams set infinite retention.
- **BI extracts.** Tableau extracts and imported Power BI datasets are copies that only change on the next refresh, and sometimes never.
- **Development environments.** Production copies used for testing, with the same personal data and fewer controls.
- **Embeddings and vector databases.** Customer service snippets vectorized for RAG carry the customer's name, tax ID and context.
- **Ad hoc exports.** The spreadsheet someone downloaded for a churn analysis and saved in the team drive.

Databricks says so in its own documentation: deleting a record from Delta Lake does not remove it from external sources such as queues, files and databases. Deletion has to follow the data's lineage, not the table name.

## How to turn deletion into a pipeline routine

The pattern that works treats the data subject's request as a data event, with the same rigor as any other load. We argued for the general logic when writing about [data governance as code](/blog/en/governanca-dados-como-codigo.html); applied to deletion, it becomes seven steps:

1. **Log the request in a control table.** Data subject identifier, request date, legal basis assessed by the DPO, decision (delete, block or anonymize) and target deadline.
2. **Resolve identity across all keys.** The same customer shows up with a tax ID in the ERP, an email in the CRM and a device ID in analytics. Without an identity table, the request deletes a third of the person.
3. **Propagate through lineage.** The catalog or the dbt dependency graph tells you which tables, extracts and indexes derive from the source. Each destination receives the deletion.
4. **Purge versions in the same job.** `REORG` and `VACUUM` in Delta, compaction and snapshot expiry in Iceberg. Time travel windows on tables with personal data should be the shortest that operations can tolerate.
5. **Separate personal data by design.** Tables with identifiable personal data are isolated, with short retention; everything else uses a pseudonymous key. This shrinks the blast radius of each deletion.
6. **Use crypto-shredding where deleting is impossible.** In immutable backups and logs that cannot be rewritten, encrypt personal data with a per-person key and destroy the key upon request. Whether this counts as deletion in your case is the DPO's call; technically, it is the pattern that scales.
7. **Measure and keep the evidence.** The job records what it deleted, where and when. The metric is the time between the request and the end of the last retention window, per data subject.

> If deletion depends on someone remembering to run a script, it does not exist. What exists is an intention to delete.

## The deadline the data team can actually promise

The question legal should ask the data team is direct: how many days, in the worst case, between the request and the last deleted byte? On platforms that never went through this exercise, the honest answer is usually "we don't know". Our estimate, based on the environments we have assessed: when someone measures it for the first time, the sum of time travel, fail-safe, raw layer and uninventoried copies comfortably exceeds 30 days.

With the routine above, the deadline becomes a setting. You can promise, for example, 15 calendar days with evidence, and defend that number in an inspection. The cost is one-time engineering and design discipline going forward, far less than rebuilding the copy inventory in a hurry after an ANPD notice.

## Questions that keep coming back

Three questions come up every time the topic is data deletion on the platform.

## What is the LGPD deadline for deleting personal data?

The LGPD sets no specific deadline for deletion. Article 19 gives 15 days for complete responses to access requests, and the regulation on data subject rights is still on the ANPD's regulatory agenda. In practice, what holds up in an inspection is a reasonable deadline, defined in policy, met and proven with records.

## Does a DELETE in the data lake satisfy the right to deletion?

Not on its own. Delta Lake, Apache Iceberg, Snowflake and BigQuery keep deleted data accessible for days in time travel, snapshots or fail-safe. For physical deletion, the job has to purge old versions, with `REORG` and `VACUUM` in Delta or snapshot expiry in Iceberg, and reach the copies outside the main table.

## When can I keep data even after a deletion request?

When there is a basis for retention under Article 16 of the LGPD, such as compliance with a legal or regulatory obligation. In that case the data stays, but blocked for other purposes, and the decision is recorded by the DPO. As a rule, a deletion request also only covers data processed on the basis of consent.
