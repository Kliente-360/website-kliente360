---
title: "Computer use agents only pay off where there is no API to call"
slug: "agente-computer-use-api-ou-rpa"
pillar: "ai"
date: "2026-12-23"
readMinutes: 8
excerpt: "An agent that clicks and types handles systems with no API, but it bills per step and fails silently. When to use an API, RPA or computer use."
tldr: "Computer use is an AI agent's ability to operate a system through the screen, reading the image and using mouse and keyboard as a person would. It pays off for low-volume, variable tasks with reversible outcomes, in systems that offer no API. Where an API exists, it is cheaper and more reliable; where the screen is stable and volume is high, RPA wins. Microsoft cites success rates of about 80% on web tasks and 35% on desktop applications, so verification has to sit outside the agent."
keywords: ["computer use agents", "RPA vs AI agents", "automation without API", "legacy systems", "Copilot Studio computer use", "AI agent reliability"]
---

**Computer use** is the market's name for the AI agent that works through the screen: it receives a screenshot, decides where to click, types, checks what changed and repeats. The appeal lies in the systems nobody manages to integrate, such as the supplier portal, the old ERP and the government website, because the agent uses the same door employees already use.

That door has a cost of its own. Every click goes through a model, so the task runs slower, is billed per step and can produce different results in two identical runs. At 98% accuracy per step, a 25-step task finishes correctly about 60% of the time, if no error gets corrected along the way.

## What changed in 2026 for agents that operate the screen

The technology left the lab and entered contracts many companies already have. Microsoft took computer use in Copilot Studio to [general availability on May 13, 2026](https://techcommunity.microsoft.com/blog/copilot-studio-blog/computer-using-agents-in-microsoft-copilot-studio-are-now-generally-available/4519427), arguing that it reaches processes stuck in portals and systems that will never expose an API. Anthropic and OpenAI offer the same capability to teams building their own agents.

The models also improved quickly. OSWorld 2.0 gathers [108 long tasks that take a person a median of about 1.6 hours](https://arxiv.org/abs/2606.29537). When it came out in June, the best agent fully completed 20.6% of them. On the [leaderboard as consulted in December](https://snorkel.ai/leaderboard/os-world-2-0/), the best result is 44.33%, on a bug-fix release of the test.

The number doubled in six months and still leaves more than half the tasks incomplete. The same agent reaches 77.67% on the partial score, which adds up the checkpoints it met. The distance between the two percentages is what matters to operations: a record that is three-quarters filled in is not a record, and someone will have to find out which quarter is missing.

## Why the pilot works and the operation fails

An agent that got the task right in the demo proved it can do it. Repeating it is a different property, and it needs a different test. An [April 2026 study on reliability](https://arxiv.org/html/2604.17849v1) ran the same tasks ten times with a strong agent: it succeeded at least once on about 78% of them and succeeded all ten times on only 36%.

Vendor documentation points the same way. [Microsoft's training material](https://learn.microsoft.com/en-us/training/modules/automate-desktop-web-tasks-computer-use-copilot-studio/3-evaluate-computer-use-scenarios) reports success of approximately 80% on web tasks and 35% on desktop applications. Custom date pickers, dynamic dropdowns and screens that load gradually are common sources of failure. The legacy system installed on a desktop, the case most often cited to justify computer use, is exactly where it succeeds least.

The shape of the error matters as much as its frequency. An RPA bot that cannot find the button usually stops and raises an exception. The agent looks for another path, sometimes finds a similar field, fills it in and reports that it is done.

> A bot that breaks tells you; an agent that gets it wrong may hand you the error as completed work.

## RPA or computer use: the math that decides

RPA is automation that repeats clicks and keystrokes from a fixed script, without interpreting the screen. An [academic experiment published in 2025](https://arxiv.org/abs/2509.04198) compared UiPath with Anthropic's agent across three challenges. In document extraction, RPA took 20 seconds and got ten out of ten; the agent took 203 seconds and got six out of ten. For building it, the order flips: about 240 minutes for RPA and 15 for the agent. The sample is small and models have advanced since, but the shape of the trade-off remains useful: the agent is cheap to create and expensive to run.

In Copilot Studio, [each step consumes 5 credits on a standard model and 15 on a premium one](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use). With the 25,000-credit pack at US$200, that comes to US$0.04 or US$0.12 per step. A 25-step task costs US$1 on the standard model. Run 40 times a day over 22 business days, it costs about US$880 a month, and US$2,640 on premium.

A Power Platform specialist estimates [US$230 a month](https://forwardforever.com/computer-using-agents-not-yet-the-new-rpa/) for the license of one RPA bot with a hosted machine. By that reference, break-even sits near 230 monthly runs of the same task. Below that, the agent's licensing costs less; above it, RPA has the edge. The math leaves out development, maintenance and verification, which shift the break-even point in each company.

## The order of choice we recommend

The screen is the interface made for people. That is why it comes at the end of the list, after the ones made for systems have been exhausted.

1. **API or MCP server.** If the system offers one, use it. The response is structured, errors have codes and permissions are controlled. It is worth asking the vendor again, because the answer from three years ago may have changed.
2. **File or database.** A scheduled export or a read-only database view handles a good share of lookups without opening a single screen.
3. **RPA.** It fits stable screens, fixed rules and high volume. The cost per run falls with use, and failures usually show.
4. **Computer use.** It fits low volume, screens that vary and tasks that require interpretation, as long as the result can be checked and undone.
5. **A person.** Payments, signatures, acceptance of terms and legal filings stay with someone who answers for them.

Item 1 often stalls for organizational reasons. When the API exists and nobody has decided who owns the data, the agent on the screen becomes a detour that hides the open question. It is the same point that makes [Salesforce and ERP integration stall on the agreement between departments](/blog/en/integracao-salesforce-erp.html), and automating the click does not solve it.

Salesforce itself illustrates the rule. In [SCUBA, a Salesforce research benchmark with 300 CRM tasks](https://arxiv.org/abs/2509.26506) published in September 2025, the best screen agents completed up to 39% of tasks with no prior demonstration and 50% with one. The platform has an API for almost all of it. An agent that updates an opportunity by clicking a button pays more to get less right.

## Six controls before putting the agent in production

When the task passes the filter and computer use really is the best option, the project becomes one of control. These are the six items we ask for before release.

1. **Verification outside the agent.** Another mechanism confirms the result: a query, a report, the confirmation number. The agent's word does not count as proof.
2. **Repeated testing.** Run each case at least ten times and record how many came out right every time. That is the percentage that applies to operations.
3. **Isolated machine.** A dedicated environment, with nobody's email or files on it, and access only to the sites the task needs. [Anthropic's documentation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) recommends both measures.
4. **Its own user.** The agent signs in with [its own identity and permissions, never with an employee's borrowed login](/blog/en/identidade-agente-ia-credencial-propria.html). Without that, the legacy system's log blames the wrong person for the error.
5. **Step and cost limits.** If the task normally uses 25 steps, stop at 50 and send it to a human queue. The cap keeps an unexpected screen from consuming the budget.
6. **A stop before anything irreversible.** The agent fills in and a person submits. Once the success rate has been measured, simple cases can be released.

Isolation has an additional reason. The agent reads everything that appears on the screen, including text planted to deceive it, and may treat it as an order. This is prompt injection, one of the [security risks the pilot does not test](/blog/en/seguranca-de-agentes-piloto-nao-testa.html). Screenshots also record personal data, so they need a retention period and access control.

The best use we see for computer use today is as a bridge. It covers the task nobody integrated, shows how much volume exists there and produces the number that justifies requesting the API or building the RPA. Treated as a bridge, it has a review date; treated as a permanent solution, it becomes one more legacy system, now billed by the click.

## Questions that keep coming back

Three questions come up when a company considers having an agent operate systems through the screen.

## Does computer use replace RPA?

Computer use does not replace RPA in stable, high-volume tasks, where the fixed script is faster, cheaper per run and more predictable. The agent wins where RPA is expensive to build: low volume, screens that vary and steps that require interpretation.

The two can coexist in the same process. RPA handles the known path and the agent handles the exception, with verification at the end.

## How much does an agent that operates the screen cost?

The cost depends on the number of steps per task. In Copilot Studio, one step consumes 5 credits on a standard model, equivalent to US$0.04 with the 25,000-credit pack at US$200. A 25-step task comes to around US$1, and the premium model triples that.

Add the machine, the repeated testing and the time of whoever verifies the result.

## Is it safe to let an AI agent use a company computer?

It is acceptable in an isolated environment, with its own user, a list of allowed sites and human approval before irreversible actions. On an employee's computer, with that person's sessions open, the risk is high, because the agent may follow instructions hidden in a page and act with that person's permissions.

Microsoft states that the Copilot Studio tool is not intended for making financial transactions. That is a good starting point for defining what stays out.
