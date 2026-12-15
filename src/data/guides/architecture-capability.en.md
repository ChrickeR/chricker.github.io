@@ 01 | 

## Architecture as an | organizational | capability

*Growing value, the ability to decide and what we need to have in common.*

An application of Organizational Flow

Shared guardrails and support · Organizational Flow Mapping

@@ 02 | HOW TO READ THIS

## What this guide gives you

Architecture as a capability means that the whole organization can make good architecture decisions, not only the architects. The guide shows how an architecture function, often called EA after Enterprise Architecture, can support that. It is for you who lead, in IT or elsewhere.

### One way, not a recipe

This is one way of doing it. You know your organization better than I do. What has grown in one place cannot be copied straight into another, because the conditions do not come along. Take what helps, rework what does not fit and leave the rest.

### How the guide is laid out

:: toc
3–9 | I · Why architecture, and why EA | What architecture is good for, why more control often means more waiting, and what the function should do.
10–12 | II · Shared guardrails and support | The three pillars in practice: who may decide what, shared processes, and a registry everyone can see.
13–16 | III · Understand together and change | Four conversations, one example from start to finish, and a test before you begin.
17 | References | The link to Organizational Flow, and further reading.

*Have ten minutes? Read pages 3, 9 and 10. One example runs through the guide: a new business customer who cannot place their first order. The company and the numbers are made up.*

@@ 03 | I / WHY ARCHITECTURE | 05

KEY MESSAGE

## Competence in people. | Capability in the organization.

> Architecture competence is knowledge and judgement in people. The architecture function's task is to hold the direction together and give support.

A construction company registers as a customer on a Monday morning. On Wednesday it still cannot order. Sales is waiting for finance, finance is waiting for sales, and the business system has stopped the order. Nobody has done anything wrong. Still the customer waits.

That is an architecture problem, even though no drawing shows it. Two systems mean different things by the word customer, and nobody has been given the task of deciding what applies.

### Three words that are often mixed up

:: cards
Capability | Something the organization manages together, such as taking on a new customer so that the first order is right. It should work even when somebody leaves.
Competence | Seeing how business, information and technology fit together. A developer can have it, and so can a product owner or an accountant.
Function | The architecture function holds the direction together across areas and supports the teams. The decisions stay with those who own the question.

### What it gives

The customer does not have to give the same details twice. Change gets easier, because you can see how things connect and who is accountable. And management sees the alternatives before the money is committed. Follow how long the customer waits and how often work is redone, not how many architecture meetings are held.

:: idea
Architecture capability grows when the competence is close to the work and the architecture function holds direction, support and learning together.

@@ 04 | I / WHY ARCHITECTURE

ORGANIZATIONAL FLOW

## The same perspective. | One concrete area.

*Organizational Flow describes an organization's ability to keep creating value. Here we use that way of seeing on architecture.*

:: tree
LIGHT | purpose
CROWN | value
BRANCHES | collaboration
TRUNK | structure
SOIL | culture
ROOTS | capabilities
loop | LEARNING
base | INFORMATION · DECISIONS · EXECUTION

### The tree is the same as in the book

Information, decisions and execution circulate through the tree, and experience comes back as learning. No part manages without the others.

### The construction company in the tree

The waiting customer shows in the crown: the value does not arrive. The cause sits further down. Sales and finance do not mean the same thing by customer (the branches), and nobody has the mandate to settle the question (the trunk). A new system would not have helped.

@@ 05 | I / WHY ARCHITECTURE | 07

## Nine principles

:: cards
Knowledge close to decisions | Whoever decides should have architecture competence beside them, not in a queue.
Same direction, different solutions | We agree where we are going and where the limits are. Not everyone has to do the same.
Each area shapes its path | The area itself describes how its capabilities and systems should develop. That is its target architecture.
Decisions at the right level | What only concerns the team, the team settles. What concerns others is settled with them.
Same accountability whoever builds | The knowledge of important choices stays with us, even when others build.
Control according to risk | A changed text and a changed payment should not be reviewed equally hard.
Share with care | A shared solution needs a benefit, an owner and a budget.
Learn and change | A rule that no longer helps is removed.
In from the start | Architecture is most useful before the solution is chosen.

### Freedom and shared direction

Let everyone do as they like, and you end up with five customer registers. Decide everything centrally, and decisions land far from those who know the question. That balance is never finished.

:: image
Freedom · the teams own the decisions | Shared direction · we hold together

*Give more room where the team has shown it can manage, and more support where the risk is high.*

@@ 06 | I / WHY ARCHITECTURE | 08

ARCHITECTURE AS AN ORGANIZATIONAL CAPABILITY

## When control creates | more waiting.

*When something goes wrong, it is easy to add a review. If the cause is still there, you get both the errors and the waiting.*

### The trust spiral

An invoice goes to the wrong customer. Management wants every new customer approved centrally. Now each customer waits two days. Salespeople find shortcuts, there are new errors, and somebody suggests one more control.

The invoice went wrong because two customers had almost the same name, and nobody had decided how to tell them apart. An extra approval does not change that. Look for the cause first.

### Review according to what is at stake

:: steps
Small change: the team does it | A new help text in the registration form. The team tests and publishes. Nobody else needs to approve.
Others are affected: talk it through | The registration number becomes optional, and finance gets invoices with no recipient. The owners agree and write down who decides.
Large consequences: bring in specialists | Security, sensitive data and large sums may need a formal approval. There your own mandates apply, and the requirements you are under.

In regulated areas, independent review may be required. Then it applies. The question is whether the review matches the risk, not whether it feels safe.

@@ 07 | I / WHY ARCHITECTURE | 11

ARCHITECTURE AS AN ORGANIZATIONAL CAPABILITY

## Ask those affected. | Let one person decide.

*The way of working is called the Advice Process. Whoever is to decide first seeks advice from those affected and those who know the question. Then they decide themselves.*

### Every decision needs a name

The product owner decides how registration should work. The information owner decides what counts as the same customer. The finance manager decides the credit limit. The team can own the service together, but a title is not a mandate.

### Advice is not approval

The decision owner has to listen but does not have to get everyone on board. If they go against a piece of advice, they write down why, and the consequences are theirs.

### Example: simpler registration

The product owner wants to cut the form from twelve fields to five. Customer service says that customers get stuck on the customer number. Finance needs the registration number and an invoice address. A developer sees that the rest can be fetched from a company register. The decision is six fields, and finance knows why.

### Write down the important decisions

Most everyday decisions need no record. Write one when the decision is hard to change, affects other teams or is likely to be questioned again. What did you choose, why, what advice did you get, and when will you look again? This is often called an ADR, Architecture Decision Record.

@@ 08 | I / WHY ARCHITECTURE | -

FOLLOW VALUE AND FRICTION

## Four signals inward. | One question outward.

*The book's four indicators show how things are going inside the organization. They can improve without the customer noticing anything. So a question outward is needed too.*

:: steps boxed
Clear ownership | Ask five people who owns customer registration. Do you get the same answer?
Loss at handovers | How often does the next person have to ask about something somebody already knew?
Waiting for decisions | How long is it from when a decision is needed until it is made?
Time to learning | How long before whoever decided finds out how it went?

:: callout
Who is better off, and how do we know? | That something is delivered says we finished. Only when somebody is actually better off have we succeeded. Write down what you expect to happen before you start, then ask those it concerned.

### Measure without a new system

Take the ten most recent cases. Write down when each came in, when it was finished and how long somebody actually worked on it. The difference is waiting. It takes an afternoon. Compare with how it looked for you last time, not with others.

@@ 09 | I / WHY ARCHITECTURE | 15

ARCHITECTURE AS AN ORGANIZATIONAL CAPABILITY

## Why EA? | To cultivate the conditions.

*Architecture is not a role but something the organization can do together. The EA function exists so that this capability grows.*

### Why the function is needed

Good solutions grow in the teams, close to the work. But without a shared direction, teams build the same thing twice and mean different things by the same word. The EA function does not do the work for them. It tends the conditions, so that the teams can decide for themselves and the parts still fit together.

### A first step: three pillars

One way to begin is to build the support on three pillars. We call it the Federated Autonomy Operating Model (FAOM): autonomy through shared processes, decisions close to the competence, and information everyone can see. It is one way of organizing the support, not a model to buy.

:: cards
Shared Processes · the trunk | Shared processes, criteria and guardrails that the teams use by themselves. Gives consistency.
Federated Approval · the branches | Decisions are made close to the competence and the accountability, by whoever holds the mandate. Gives autonomy.
Central Registry · the light | Target architecture, principles, important decisions and ownership in one place, open to all. Gives transparency.

### No new gates

Federated Approval does not mean spreading the review across more gates. Whoever has the competence and the mandate for the question decides, after advice from those affected. The architecture function does not approve everything. Where formal review is required, it applies as before.

### The assignment on one page

See the answers as an example to talk about. What matters is that you answer the questions together.

:: table
Question | Example answer
Why do we exist? | So that the teams can make good architecture decisions themselves, and so that the parts fit together.
What do we do? | Hold the direction together. Spread patterns that work. Support teams in difficult choices. Raise obstacles no team can solve alone.
What do we not do? | We do not approve every solution. We do not take over the teams' decisions.
What may we decide? | Shared principles and patterns, after advice from the teams.
Who gives us the assignment? | Business and IT management together.
How do we know it works? | The teams wait less, make fewer mistakes and solve more themselves.

### The first 90 days

:: steps
Month 1: listen | Visit five teams. What are they waiting for, and where do decisions get stuck? Write the assignment and get management's yes.
Month 2: help for real | Choose a flow that gets stuck and lead the four conversations in part III.
Month 3: turn the answers into support | Turn what you learned into a template or a rule with an owner. Show management what got better.

When the third team asks the same question, it is time for a template. A company with three teams may manage with a part-time architect. The function must never become a gate that everyone has to pass.

@@ 10 | II / SHARED GUARDRAILS AND SUPPORT | 20

FEDERATED APPROVAL · DECISIONS CLOSE TO ACCOUNTABILITY

## Who owns what, | and who may decide?

*Federated Approval in practice: whoever owns the question decides, after advice from those affected. Management decides who owns what. Swap the role names for your own and write in which people it means.*

:: table
Role | Owns and decides on
Business and IT management | Direction, priorities and money. Decides who owns what.
Domain team | Its service and its target architecture. Decides by itself on what only concerns the team.
Information owner | What a term means and who may use the data. Can leave everyday cases to a customer data steward.
Architecture function | Shared principles and patterns, after advice from the teams. Gives advice on other questions, but is no gate.
Platform team | Shared technical services that teams use without asking.
Security and risk | Requirements and mandatory controls. This is where a formal approval may be needed.

### Write it where everyone can see it

Ownership and mandates belong in the shared registry, the Central Registry. Then nobody has to ask around to find out who decides, and it shows when somebody changes role.

### What a mandate can look like

The mandate makes ownership concrete for everyday cases. The business system warns that a new customer may already exist. Who settles it?

:: table
Situation | Who settles it, and how
Same registration number and address | The customer data steward merges the customers at once.
Same registration number, different invoice address | The customer data steward, after asking sales. Answer the same day.
Different registration numbers, similar names | Two customers. The system lets the order through.
Registration number missing or looks wrong | The information owner, within one working day.
The customer has unpaid invoices | The finance manager. It is a credit question, not a duplicate.

### Silence is not a yes

Write how long to wait and who to go to next. Look again after a month: if many get stuck on the same row, it is the row that needs to change, not the people.

@@ 11 | II / SHARED GUARDRAILS AND SUPPORT | 19

FEDERATED APPROVAL · DECISIONS CLOSE TO ACCOUNTABILITY

## Adapt support and mandate | to ability and risk.

*Federated Approval does not mean that everyone may decide everything at once. How large the mandate is depends on the risk and on what the team has shown. Look at one decision at a time.*

### Lower risk: practise, or go ahead

Is the team new to the question? Take a small step that can be undone, with somebody experienced beside you. Has the team done it before with good results? Let it decide. What counts is what the team has shown, not titles.

### Higher risk: the review applies to everyone

An inexperienced team needs support and a narrower mandate. An experienced team can make more decisions, but is not excused from a required review. Even a skilled surgeon follows the checklist.

:: try risk

@@ 12 | II / SHARED GUARDRAILS AND SUPPORT | 16

SHARED PROCESSES AND CENTRAL REGISTRY

## Make it easy | to do it right.

*Shared Processes make it easy to do it right without asking. The Central Registry makes it visible what applies. Start with something that gets in the way often.*

:: table
How it is today | What the support can look like
Each team connects systems in its own way | An API template, and a test that speaks up when the systems no longer understand each other.
Security errors are found the week before launch | The check runs at every change. An answer in minutes.
Every solution waits for the same review | The team settles normal cases within written limits.
Evidence for the audit is collected by hand | The checks save their results themselves.

“We shall have good data quality” helps nobody. “A company cannot be saved without a valid registration number” can be built into the form.

### Central Registry: the architecture as text

Gather the target architecture, the principles and the important decisions in one place, as text files with version history. Then everyone can see what applies and why, and anyone can suggest a change. This is called Architecture as Code. Want to see what it can look like? [Troi Architecture Hub](/tools/architecture-hub/) is a prototype with a made-up insurance company.

### Let the guardrails check themselves

When the architecture is text, a computer can check part of it. The rule that the website must never read straight from the finance system's database can become a test instead of a line in a document. Such tests are called fitness functions.

:: steps
Write the rule and the reason | What applies, why, and who owns the rule.
Check at every change | The answer should come while it is still easy to change.
Say how to fix it | “The website reads from the finance system's database. Use the customer API instead.”
Warn first, stop later | Stop new errors once you know the rule catches the right things. Make exceptions visible, with an owner and an end date.

A green test shows that one particular thing is right, not that the customer is better off. Difficult trade-offs still need a person.

@@ 13 | III / UNDERSTAND TOGETHER AND CHANGE | 22

ORGANIZATIONAL FLOW MAPPING / WORKING GUIDE

## Understand together. | Change where it is needed.

*Organizational Flow Mapping is our suggestion for how you find out what is in the way and agree on what to do about it.*

### How the capability grows

The first time, the architecture function leads the conversations. The second time, the team leads, with an architect beside it. The third time, the team manages by itself, and the function can help somebody else.

### Write the assignment in five lines

:: table
Question | Example
Who should be better off? | New business customers who want to buy the same day.
What are we looking into? | The path from registration to first order.
Which decision should it lead to? | Who settles whether two customers are the same, and how.
Who owns the question? | The head of sales. They can give mandate and time.
What must not get worse? | Invoices must still go to the right company.

### Bring those who know

The salesperson who registers customers, the accountant who gets the warnings, customer service, and the developer who built the check. And somebody who can say yes. Bring three cases that went quickly and three that got stuck, so that you talk about what happened on 14 March and not about how it usually is.

@@ 14 | III / UNDERSTAND TOGETHER AND CHANGE | 30

ORGANIZATIONAL FLOW MAPPING / WORKING GUIDE

## Four conversations | that lead to action.

*One conversation a week for a month is a good starting point. If you only get one, choose the third.*

:: steps boxed
What should get better? | One hour. The owner of the question, some who do the work and somebody with architecture competence. You leave with the assignment in five lines.
What needs to work? | Two hours. Write the customer's need at the top, “I want to order today”, and ask what must work for that to happen. Build what makes you special, buy what is the same everywhere. You leave with two or three proposals.
How does it work today? | Half a day. Put up what happened in a real case, note by note, and mark the waiting. Let different stories stand side by side, because the problem is often between them. You leave with one or two obstacles.
What do we try? | Ninety minutes, and whoever may decide is there. Choose one change, write the decision and agree when you stop. You leave with a name and a booked follow-up.

### What the architecture function does

Before the conversations, it helps the owner choose the question and invite the right people. During them, it asks the questions no department asks by itself. Afterwards, it takes care of what concerns more than the team. It does not take over the decision.

:: try record

@@ 15 | III / UNDERSTAND TOGETHER AND CHANGE | 31

ORGANIZATIONAL FLOW MAPPING / WORKING GUIDE

## From a waiting customer | to a first order.

*The whole example on one page. The numbers show how you can count, not what you can count on.*

### What happened

The customer registered on Monday at 09.10. The business system found a similar name and stopped the account without telling anyone. Customer service emailed finance, finance asked sales, and on Wednesday the account was opened. Somebody worked on the case for twenty minutes. The rest was waiting.

### What they saw in the same room

Sales thought finance decided whether a customer was a duplicate. Finance thought sales did. Technology had made up how similar the names could be, because nobody else wanted to decide. Everyone had done their job. What was missing was a decision.

### What they changed

The information owner wrote the rules on one page, and the customer data steward may settle ordinary cases. The system now compares registration numbers instead of names. The mandate on page 10 is the result. It took three weeks, and no new system was bought.

:: table
After 30 days | Before → after
New customers who can order the same day | 4 of 10 → 8 of 10
Longest wait | 2 working days → 1 working day
Invoices to the wrong company | 1 → 1
Emails between sales and finance per new customer | 3 → 1

### What the architecture function takes with it

Customer service has the same problem, so the rules become a template everyone can use. The function also sees that several systems have no owner for their data, and raises it with management. The next team leads the conversations itself.

@@ 16 | III / UNDERSTAND TOGETHER AND CHANGE | 33

ORGANIZATIONAL FLOW MAPPING / WORKING GUIDE

## Try it, follow up | and know when it fits.

*A decision is a guess with a name on it. Find out whether it was right.*

### Keep the trial small

One customer group, one month, one change. Decide in advance when you stop, for example if two invoices go wrong in a week. Look for what got worse too: has the work disappeared, or just moved to somebody else?

### Let the result mean something

If it goes well, the customer data steward may settle more cases. If it goes badly, find out why. Tell other teams what you learned. That is how shared support grows, out of something that has worked for somebody.

### When this way of working does not fit

Do you already know what is wrong and who may fix it? Do it. During an outage the routines apply: fix it first and ask why later. And if there is no owner with time and mandate, the result is a map nobody uses. Sort that out first.

:: try test

@@ 17 | REFERENCES

## The perspective behind the work

The guide builds on TROi's text on architecture as an organizational capability and on the book Organizational Flow. The book describes a way of seeing organizations. The guide shows one way of using it.

Organizational Flow Mapping is a suggested way of working. The reasoning about risk and ability is meant to support conversations and has not been scientifically tested. Wardley Mapping, EventStorming, Team Topologies and Domain-Driven Design have their own originators and can help you go deeper.

:: refs
Organizational Flow | /organizational-flow/
Key concepts | /organizational-flow/concepts/
The Picture I Keep Coming Back To | /organizational-flow/the-picture-i-keep-coming-back-to/
The Conditions Don't Come in the Box | /organizational-flow/the-conditions-dont-come-in-the-box/
Equipping, Not Reviewing | /organizational-flow/equipping-not-reviewing/
Settling the Few Things | /organizational-flow/settling-the-few-things/
Different Capabilities, Different Conditions | /organizational-flow/different-capabilities-different-conditions/
Creating Value | /organizational-flow/creating-value/
Measuring Value | /organizational-flow/measuring-value/
Architecture as Competence | /organizational-flow/insights/architecture-as-competence/

*The companies, events and numbers in the examples are made up. The tree model means the same as in the book.*
