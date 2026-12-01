---
title: "Real-time data: when streaming pays off and when batch is enough"
slug: "dado-em-tempo-real-streaming-ou-batch"
pillar: "data"
date: "2026-12-01"
readMinutes: 7
excerpt: "Streaming costs more and needs an on-call rotation. The yardstick is decision latency: four tiers and five questions to choose between streaming and batch."
tldr: "Real-time data only creates value when someone, a person or an agent, acts on it faster than the next batch cycle would deliver it. The choice between streaming and batch is decided by decision latency, not by the latency the platform can offer. For most mid-market use cases, 5- to 15-minute micro-batch is enough; true streaming pays off in fraud, pricing, inventory and automated agent actions."
keywords: ["real-time data", "streaming vs batch", "micro-batch", "Apache Kafka", "data latency", "streaming cost"]
---

**Real-time data** has become a default requirement in almost every project that lands on the table. The brief asks for a "real-time dashboard", the vendor shows millisecond latency, and the conversation ends with a Kafka cluster nobody can price for year three. In 2026 the pressure grew: in March, IBM closed its acquisition of Confluent, the company behind managed Kafka, for about US$ 11 billion, and markets it as "the real-time data engine for AI". The same month, Databricks made the real-time mode of Structured Streaming generally available.

The movement is real and has a reason: AI agents consume data without a human filter and decide now. But the question the decision-maker needs to ask has not changed. It is not "can the platform deliver in seconds?". It is "will anyone act differently if the data arrives in seconds instead of fifteen minutes?". When the answer is no, streaming becomes a fixed cost with no return.

## Why every project asks for real time

The request for real time almost never comes from a decision that needs seconds. It comes from three more common places.

The first is distrust. The dashboard has already shown a wrong number, someone found out the data was from yesterday, and "real time" became a synonym for "data I trust". The problem there is quality and refresh transparency, not latency. A visible "updated at 9:40" stamp solves more than a streaming pipeline.

The second is comparison with consumer products. The manager sees the bank app update the balance instantly and expects the same from the sales report. But the balance updates instantly because a wrong transaction is expensive within seconds. The sales report is read twice a day.

The third, and the most legitimate in 2026, is the agent. An agent that approves a discount, reserves inventory or blocks a transaction [needs near-real-time data](/blog/en/dado-pronto-para-ia-arquitetura-agente.html), because it decides without a human to notice the number is stale. That case exists. But it covers a small slice of the company's data, not the whole warehouse.

> Real time is not an attribute of the data. It is an attribute of the decision someone makes on it.

## The right yardstick is decision latency

**Decision latency** is the interval between a fact happening and someone (a person, a rule or an agent) acting on it. That latency defines the architecture, not the latency the tool promises.

In practice, use cases fall into four tiers:

1. **Daily or few-hour batch.** Financial close, management reporting, churn analysis, planning. The decision happens in a meeting or a weekly cycle. Refreshing faster changes nothing.
2. **5- to 15-minute micro-batch.** Service operations dashboards, sales queues, campaign tracking, most consumption by agents that answer questions. Incremental tables solve it without new infrastructure: Snowflake's *dynamic tables*, for example, are defined in SQL with a *target lag* of a few minutes, and the warehouse itself handles the incremental refresh.
3. **Seconds-level streaming.** Fraud detection, dynamic pricing, inventory reservation, equipment failure alerts, automated agent actions on an event. Here the value lost per minute of delay is measurable.
4. **Sub-second.** On-screen personalization, programmatic media bidding, machine control. Few mid-market companies have this case outside their core product. Databricks states, in its real-time mode documentation, end-to-end latencies as low as 5 milliseconds; that is a vendor number, and the documentation itself recommends benchmarking on your own workload before relying on it.

Our estimate, from the projects we follow: in mid-market companies, fewer than one in five use cases that arrive labeled "real time" actually sit in tiers 3 or 4. The rest fit tier 2, and a relevant share fits tier 1 with a clearly visible refresh stamp.

## What streaming really costs

Streaming costs more than batch, and the difference is not only in the compute bill. The FinOps Foundation itself, in its working group on real-time data platforms, starts from the premise that streaming costs more and that the extra spend must buy a capability batch cannot deliver. The useful discussion is whether that capability is worth the price in your case.

The costs show up in four places:

1. **Always-on compute.** A batch job runs, finishes and shuts down. A streaming consumer stays up 24 hours a day, including the Sunday early morning when almost no events arrive. Autoscaling helps, but does not bring it to zero.
2. **On-call.** A batch pipeline that fails at 3 a.m. can be reprocessed at 8 a.m. A streaming pipeline that stops at 3 a.m. accumulates lag, and the system that depends on it (the fraud engine, the agent that reserves inventory) starts deciding in the dark. Whoever runs streaming in production needs people on call.
3. **Fixing is harder.** Reprocessing a day of batch means running the job again. Fixing an error in streaming involves out-of-order events, duplicates, accumulated state and replay from a point in the log. All of it has solutions, but it takes engineering the BI team usually does not have.
4. **Schema changes.** A new column in the source system breaks the consumer in minutes, not the next day. Without data contracts between producer and consumer, streaming only speeds up the arrival of the error.

The counterargument exists too and deserves a hearing: batch has hidden costs, such as decisions made on stale data and overnight windows that overrun. Confluent, for example, publishes estimates that self-managed Kafka costs 3 to 5 times more than the managed service once staff and uptime are counted. It is an estimate from the company that sells the managed service. The math only closes when you run it with your own workload, as we argued in [data FinOps starting with the model, not the invoice](/blog/en/custo-data-warehouse-finops-de-dados.html).

> Streaming is not a faster pipeline. It is one more production system, with its own on-call.

## Five questions before approving a streaming pipeline

We use these questions to decide case by case. If three or more answers point to batch or micro-batch, streaming waits.

1. **Who acts on the data, and how fast?** If the answer is "the manager, in Monday's meeting", it is batch. If it is "the fraud engine, before approving the purchase", it is streaming. If nobody can say, the requirement does not exist yet.
2. **What does each minute of delay cost?** Estimate it in money: lost sales, approved fraud, inventory sold twice. If the number does not show up, the gain will not either.
3. **Is the source data already an event?** Systems that publish events (payments, clicks, sensor readings) fit streaming. Systems that only update a record in a database require change capture first, and sometimes the [native replication of zero-ETL](/blog/en/zero-etl-mito-ou-realidade.html) delivers the freshness you need without a streaming pipeline of your own.
4. **Who handles the incident after hours?** If there is no name for this answer, the pipeline will run without an owner. Define on-call before the first event.
5. **Has micro-batch been tested?** Before setting up Kafka and Flink, run the same case with incremental refresh every five minutes in the warehouse the company already operates. In many projects, the difference users perceive is zero and the difference in the bill is large.

## Where to start when the case is real

When the answers point to streaming, the lowest-risk path is narrow: one use case, one event stream, one consumer with an owner. Fraud and inventory are good first candidates because the value of each minute is easy to measure and the data scope is small.

The most common mistake is the opposite: building a "streaming platform" for the whole company before the first case that pays for itself exists. The platform gets ready, teams keep consuming from the warehouse in batch, and the fixed cost keeps running.

For the rest of the data, the path is to improve batch: incremental refreshes, a visible refresh stamp on every dashboard and alerts when a load runs late. That solves the distrust, which is usually the real request hidden behind "real time".

IBM's purchase of Confluent and the maturity of streaming in data platforms make real time more accessible than it was three years ago. That does not change the underlying question. It only changes the price of getting the answer wrong, which now looks smaller than it is.

## Questions that keep coming back

Three questions come up in almost every conversation about real-time data.

## What is the difference between streaming and batch?

Batch processes data in blocks, at set times, such as a load every hour or every night. Streaming processes each event as soon as it happens, with latency of seconds or less, using systems such as Apache Kafka and Apache Flink. Between the two sits micro-batch, which processes small blocks every few minutes and covers most operational needs.

## When is it worth investing in real-time data?

It is worth it when someone, a person or an agent, acts on the data faster than the next batch cycle would deliver it, and each minute of delay has a measurable cost. Fraud, dynamic pricing, inventory reservation and automated agent actions are the typical cases. Management reports, financial close and trend analysis almost never justify the cost.

## Can micro-batch replace streaming?

It can in most operational cases, where a refresh every 5 to 15 minutes is indistinguishable from real time for whoever uses the data. It cannot when the decision must happen in seconds, such as blocking a suspicious transaction before approving it. The practical recommendation is to test micro-batch on the current warehouse before building streaming infrastructure.
