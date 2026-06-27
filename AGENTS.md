# AI Agents Guidelines

This document outlines how AI coding assistants should interact with this repository.

1. **Jira-Driven Development:** No business features should be implemented without a corresponding Jira ticket reference.
2. **Infrastructure First:** Ensure all skeleton code runs cleanly in Docker before adding application modules.
3. **Strict Typing:** All Python code must pass `mypy` strict checks. All TypeScript code must pass `tsc` without errors.
4. **Testing Mandatory:** Any new logic must be accompanied by unit tests.
