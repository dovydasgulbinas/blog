---
description: "Résumé of Dovydas Gulbinas, senior full-stack engineer (AI-native)."
title: "Dovydas Gulbinas"
---

<!-- <img src="personal-photo.png" alt="me" width="125"> -->

> ▪ [Lithuania (Šiauliai)](https://osm.org/go/0lXArlB--?relation=1714886) or Remote ▪ <dovydas.gulbinas@protonmail.com> ▪ [+37060243562](tel:+37060243562) ▪ [GitHub][gh] ▪ [LinkedIn][li] ▪ [Blog][blog]

## Experience

➤ **Senior Full-stack Engineer, AI-native** - *Various Companies (July 2024 -  present)*

- *Recruitment & staffing company* (Aug 2025 - present). Main engineer on a workforce platform that matches temporary workers with shifts. It handles client orders, digital contract signing, time tracking and payroll links across four Baltic and Nordic markets (Django, DRF, Celery, PostgreSQL, Angular, AWS).
	- Took the system from manual deploys to a tagged release process: Bitbucket Pipelines, migrations run as one-off ECS tasks, hotfix branches, release freezes, prebuilt CI images.
	- Made production more secure: WAF and load-balancer rules, geo-blocking, limits on sign-in attempts, CloudTrail, IMDSv2, malware scans on S3 uploads, Turnstile captcha.
	- Kept personal data out of logs, Sentry and session recordings, in line with GDPR.
	- Designed and shipped a role-based access model for client companies (supervisor, viewer, manager), with its API and UI, in staged releases.
	- Upgraded old dependencies and removed dead parts: Elasticsearch, unused OAuth backends, abandoned packages. Replaced the social sign-in library with in-house code and moved the frontend from TSLint to ESLint.
	- Set up daily monitoring with Sentry, CloudWatch and support tickets. Found and fixed root causes in production, including slow queries and database timeouts.
	- Introduced AI-assisted delivery: automated triage, code review and Playwright evidence videos on every ticket. Wrote 2,700+ commits across the backend and frontend.
- [*Sanitex*](https://sanitex.eu/) Logistics company with specialization of forming UBL documents


➤ **Founder** - *[AFarm](https://afarm.lt/) (May 2024 - present)*

CI/CD and AI-assisted delivery: automated path from merged code to production, AI in testing and pull-request review, security patching.


➤ **Senior Back-end Engineer II** - *[Tromzo](https://tromzo.com/) (Oct 2023 - July 2024)*

Worked at a cyber security start-up, specializing in vulnerability aggregation,of large datasets (Django, GraphQL, MySQL).

- Identified and fixed infrastructure issues related with webhook handling and load management 
- Initiated and built integration error reporting dashboards
- Maintained 3-way Jira integration 


➤ **Back-end Engineer** — *[Auriga Baltics](https://auriga.com/) (July 2020 — August 2023):*

Worked on two different projects as a sub-contractor in fintech and medical equipment fields:

- [*Nymbus*](https://nymbus.com/) Digital banking as a service project (Jython, Java)
	- Initiated and developed testing environment for running Python unittest module inside Java runtime.
	- Lead and built two-ended integration between CSI and Lightico for digital PDF document signatures.
	- Lead and implemented document verification using Socure's DocV.
	- Directed continuous integration using GitLab's CI and OpenShift clusters.
	- Initiated and directed multiple code quality improvements in the project.
	- Was promoted to team-lead and was financially incentivized three times.

- [*Fresenius*](https://www.freseniuskidneycare.com/) Hardware state simulation for kidney dialysis machines (CANape, CPython, ASAP2, Jenkins, C++)
	-  Improved our C++ code parser written in Python, for generating a2l tags in the source code.
	-  Designed and built a monitoring tool for relevant linked variable metrics and monitoring.

➤ **Back-end Developer** — *[Risika A/S](https://risika.dk) (Sep 2019 – July 2020, Copenhagen):*

Worked in a fintech startup specializing in large quantities of business data.
Helped out with streamlining some essential parts of data pipeline and deployment:

* Redesigned and implemented company’s search engine functionality and end-points (PyPy, Falcon, PostgreSQL).
* Automated parts of deployment & testing process (Docker, Drone CI).
* Refactored company's API code base to use JSON schema for payload validation.

➤ **Back-end Developer** — *[Moment Credit](https://www.momentcredit.lt/) (Apr 2017 – Sep 2019):*

Made and deployed multiple applications using (Django/Django Rest frameworks, Unit Test, Oracle SQL).
My notable contributions were:

* Designed and built and automated passport/ID scanner & text recognizer (Django, OpenCV). It saved hours of manual work in our company, since prior to this project all passport/ID entries were done manually.  The challenging part was to learn Computer Vision and OpenCV4 fundamentals in less than 1 week.
* Built and designed a system for controlling/limiting access to sensitive web portals (Django, Open LDAP, x509, Fabric v1).

➤ **Odoo Framework ERP Developer** — *[Digitouch](https://digitouch.lt/) (Oct 2016 – Apr 2017, Vilnius):*

Wrote custom Enterprise Resource Planning **ERP** modules used for accounting. Most impactful project:

* Odoo framework module which processed large number of invoices and computed a summary that was later submitted to our local tax authority.  This project proved to be lucrative because it saved more than 4 hours of accountant's labor.

➤ **Back-end Developer** — *IT Girnos (Apr 2016 – Oct 2016, Vilnius):*

Wrote and designed multiple API endpoints (Flask).  Had a few front-end related tasks (Angular JS). Utmost project:

* Web to Short Message Service **SMS** application (Flask).  The most challenging part was to self-teach and implement SMS (SMPP 1.4) protocol, since SMS was sent directly through the mobile operator's infrastructure.

➤ **Hardware Tooling Suite Engineer** — *WiliBox(temp position) (Sep 2015 – Feb 2016, Vilnius):*

* Wrote tooling in Python for Wi-Fi router board calibration (CPython, Tkinter).

## Technical Experience

**Programming Languages**

- **Python:** The language of expertise. I have worked with CPython, PyPy and Jython.  
- **Bash:** Second most used language in my daily work.
- **Java:** Developed financial products using this language.
- **JavaScript:** Worked with Angular, Vue, Node.js and Playwright(TypeScript)
- **Other:** Git, Java, PHP, SQL, C++, CSS.

## Other Technical Experience

- **Docker:** Proficient.  Wrote multiple “production-ready” containers for: Open LDAP, Kerberos, LAMP stack and others
- **Ansible:** Proficient. Created multiple scripts for server deployments
- **Apache & NGINX:** Proficient.  Configured multiple web servers and reverse proxies for various projects, additionally used NGINX as a load balancer in round-robin fashion.
- **Linux:** Proficient. I know how to manage services using **systemd** wrote multiple services and timers for it.  Basic knowledge of Linux networking & **iptables** utility.
- **Technical Documentation Creation:** Wrote API documentation for Risika.com. I have my own blog
- **Parametric 3D modeling OpenScad, FreeCAD**
- **E2E Testing:** Proficient with Playwright both in Python and TypeScript runtimes.

## Education

2013-2017
:   **Bachelor's, In Modern Technology Physics** | Vilnius University, Vilnius.

##  Other Skills & Hobbies

- Hardware, electronics, and home automation
- Badminton
- Languages: English (CEFR C1), Lithuanian

[gh]: https://github.com/dovydasgulbinas/
[li]: https://www.linkedin.com/in/dovydas-gulbinas-b09126104/
[bc2mb]: https://github.com/dovydasgulbinas/django-apps/tree/master/bmbhelper
[decluterfy]: https://github.com/dovydasgulbinas/decluterfy
[blog]: https://dovydas.xyz
