# Start Autonomous Promotion Cycle
When the user invokes `/promote <focus>`, initiate the promotional material generation cycle.

### Execution Sequence
1. **Act as the Product Manager**: Run `write_specs.md` to outline the promotional copy scope (target audience, key features of SwingPro AI, required links and references).
2. **Shift Context to Marketing Copywriter**: Run `write_promo.md` using the PM outline to generate scripts, email outreach templates, and social posts.
3. **Shift Context to QA Engineer**: Audits the draft copy for compliance, verifies URL formats, and reviews tone.
4. **Shift Context to DevOps Master**: Save and package final contents to `production_artifacts/promo/`.
