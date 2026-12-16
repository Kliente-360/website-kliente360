---
title: "Salesforce release updates: the 2027 calendar that breaks integrations"
slug: "release-updates-salesforce-retiradas-2027"
pillar: "sf"
date: "2026-12-16"
readMinutes: 7
excerpt: "Spring '27 retires Salesforce to Salesforce and the OAuth password login. How to treat release updates as routine before an integration stops."
tldr: "Salesforce release updates are platform behavior changes with a mandatory enforcement date, published three times a year alongside each release; feature retirements are the extreme case, where the functionality ceases to exist. The Spring '27 cycle concentrates changes in authentication and integration: the OAuth username-password flow stops working on February 20, 2027, with no option to re-enable it, and Salesforce to Salesforce is retired. The risk is not the release itself but integrations without an owner, which break outside Salesforce and surface as errors in another system."
keywords: ["Salesforce release updates", "Spring '27", "OAuth username-password retirement", "Salesforce to Salesforce retirement", "Salesforce release calendar", "Salesforce integration"]
---

**Salesforce release updates** tend to be treated as optional reading: a long list in Setup, with deadlines that seem distant and names that seem too technical to reach the leadership team. That works until the day the ERP stops receiving orders and the log shows `invalid_grant`. Every cloud CRM changes under its users' feet. The difference with Salesforce is that it warns months ahead, in public, with a date attached.

The cycle that starts with Spring '27 is a good test of that discipline. The heaviest changes are not in the interface or in automation. They are in authentication and integration, precisely the layer the admin sees least and which, when it breaks, breaks in another system.

## What changes between December 2026 and February 2027

According to Salesforce's public calendar, the Spring '27 sandbox preview starts on January 8, 2027, and production upgrades happen over three weekends between mid-January and February 20, depending on the instance. Some changes don't even wait for the release. The items that weigh most for anyone with integrations:

1. **OAuth username-password flow.** According to Salesforce's official help article, published on October 14, 2026, the flow stops working for connected apps on February 20, 2027, across all editions, with no opt-out. The change was announced in Spring '26 and postponed from Winter '27. Release trackers indicate the user-agent and hybrid user-agent flows retire on the same date.
2. **Salesforce to Salesforce.** The record-sharing feature between orgs could no longer be enabled in new orgs and is retired in Spring '27.
3. **Legacy authentication for Salesforce Connect cross-org.** The password and legacy OAuth options of the cross-org adapter go away; connections need to move to named credentials.
4. **Salesforce for Outlook.** The desktop plugin's retirement was pulled forward from December 2027 to January 30, 2027. Contact, event and task sync stops; the recommended migration targets are Outlook Integration and Einstein Activity Capture.
5. **Changes already enforced.** The device flow was restricted to local External Client Apps on November 30, 2026, and the SOAP API `login()` began requiring the *Use Any API Auth* permission on December 1, 2026. Old data loaders and load scripts are the first to feel it.

There are also behavior changes in Spring '27, such as asynchronous sharing recalculation and full rollback in platform event triggers. They don't take down integrations, but they change the outcome of automations tested on the previous version.

## Release update and feature retirement are not the same thing

A **release update** is a behavior change that Salesforce publishes with a test window: it appears in Setup > Release Updates, can be activated before the deadline and applies to everyone on the enforcement date. A **feature retirement** is the end of a capability, announced in a help article and in the release notes, with a shutdown date. The first changes how something works. The second removes the something.

The distinction matters because the two arrive through different channels. The release update shows up on the admin's screen, with a deadline and a test button. The retirement lives in a help article nobody subscribes to and which, as with Salesforce for Outlook, can have its date moved up by almost a year. Anyone who only follows the Release Updates page sees half the calendar.

Salesforce can also postpone, narrow or cancel a release update between releases. The username-password flow is the example: it was planned for Winter '27 and moved to February. That is no reason to wait. It is a reason to have someone check the current state every cycle, instead of trusting the list someone read six months ago.

## Why the break happens outside Salesforce

Most Spring '27 changes hit **whoever connects** to Salesforce, not whoever works inside it. A sales user notices nothing on February 20. The middleware that syncs orders with the ERP, the nightly load script and the BI tool that authenticates with username and password do notice. And the error shows up in their logs, not in Salesforce.

That is the pattern that makes the cycle dangerous. The integration was built by a vendor who has since left, with a service user nobody owns. The admin gets the release update notice but doesn't know the integration exists. The integration owner knows it exists but doesn't read Salesforce release notes.

> A release update doesn't warn the integration owner. It warns the admin, who often doesn't know the integration exists.

In our experience with mid-sized companies, a production org that is five or more years old carries somewhere between 10 and 30 active integrations, and it is common for a third of them to have no identifiable owner. The range is our own estimate, but the inventory of [forgotten connected apps and OAuth tokens](/blog/en/seguranca-connected-apps-salesforce.html) usually confirms the size of the problem. The security audit and release preparation use the same list: who connects, with which method, on whose behalf.

## How to find what will break before the date

The good news is that the username-password flow leaves a trail. Salesforce's official article shows the way: in Setup > Login History, display the *Login Subtype* column and look for "OAuth Username-Password" entries. A SOQL query on the `LoginHistory` object, filtering `LoginSubType = 'OAuth Username-Password'` and listing the `Application` field, gives the same answer. Every application that shows up there is an integration that stops on February 20.

The replacements are also defined. For end-user login, the web server flow with the PKCE extension. For server-to-server integration, the client credentials flow, with JWT bearer as a common alternative. The switch is not just a parameter change: it changes where the credential lives, who rotates it and which integration user appears in the audit trail. Done well, the migration leaves the integration more secure than it was.

For Salesforce to Salesforce, the work is architectural. Anyone using the feature to share records between orgs needs to decide what replaces it: the Salesforce Connect cross-org adapter with named credentials, API and event-based integration, or data sharing via Data 360. It is the same discussion as the [multi-org strategy between consolidating and governing separation](/blog/en/multi-org-salesforce-consolidar-orgs.html), now with a deadline.

## Six steps to treat release updates as routine

Salesforce ships three releases a year. Treating each one as a standalone project is expensive; treating it as routine is cheap. The sequence we recommend:

1. **Name an owner for the calendar.** One person is accountable for reading Release Updates, release notes and retirement articles every cycle. They don't have to do everything, they have to make sure every item has a destination.
2. **Classify each change by layer.** Authentication and integration, automation behavior, permissions and security, interface. The layer defines who needs to be warned outside the Salesforce team.
3. **Keep the integration inventory alive.** For each integration: system, authentication method, integration user, technical owner and business owner. Without that inventory, step 2 has nobody to send the warning to.
4. **Test in the sandbox preview.** The Spring '27 preview opens on January 8. Having at least one sandbox on a preview instance, with representative data and integrations, is what turns the notice into a test. A [sandbox strategy with disciplined refreshes](/blog/en/sandbox-strategy.html) is a prerequisite, not a luxury.
5. **Activate before enforcement, in a controlled window.** A release update that can be activated early should be activated early: the error shows up on a planned Tuesday, with the team on hand, not on an upgrade Saturday.
6. **Close with evidence.** Record what was tested, what changed and who validated it. In the next cycle, that record is the starting point, and in an audit it is proof that the change was managed.

> Salesforce's retirement calendar is public. Being caught off guard by it is an operational choice.

## The real cost is the integration without an owner

None of the Spring '27 changes is arbitrary. Password-based OAuth flows expose credentials, and Salesforce to Salesforce and the Outlook plugin already have replacements. Salesforce is closing doors that should have been closed earlier.

What separates the company that gets through February without an incident from the one opening an emergency ticket is not the size of its Salesforce team. It is having, somewhere, the list of who connects to the org and who answers for each connection. With it, a release update becomes a calendar task. Without it, every release is a gamble.

## Questions that keep coming back

The questions that come up most when the Salesforce release update calendar lands on the desk of whoever answers for integrations.

## What happens to integrations using the username-password flow after February 20, 2027?

They stop authenticating. According to Salesforce, attempts appear in Login History with the status "OAuth Username-Password Flow Disabled" and the token request fails with an `invalid_grant` error, with no option to re-enable the flow.

The fix is to migrate the integration to the web server flow with PKCE, when there is an end user, or to the client credentials flow, when the connection is server-to-server. To find affected integrations, querying Login History for the "OAuth Username-Password" subtype lists the applications still using the flow.

## What is the difference between a release update and a feature retirement in Salesforce?

A release update is a behavior change with a test window and a mandatory enforcement date, visible in Setup > Release Updates. A feature retirement is the end of a capability, announced in a help article and in the release notes, with a shutdown date. Following only the Release Updates page leaves retirements out.

## What replaces Salesforce to Salesforce?

There is no single replacement. The most common options are the Salesforce Connect cross-org adapter with named credentials, API and event-based integration between orgs, or data sharing via Data 360, when the company already uses Salesforce's data platform.

The choice depends on why the orgs were exchanging records. If the reason was a single customer view, the decision is a multi-org strategy one; if it was a specific operational flow, an API integration solves it at lower cost.
