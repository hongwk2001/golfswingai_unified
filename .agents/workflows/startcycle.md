# Start Autonomous Cycle
When the user invokes `/startcycle <idea>`, initiate the development lifecycle sequentially using `.agents/agents.md`.

### Execution Sequence
1. Act as the Product Manager: Run `write_specs.md` utilizing the raw `<idea>`.
   (Loop this step. Wait for explicit human confirmation. If the user edits the specification file or adds chat comments, re-read and revise. Loop until the user types "Approved".)
2. Shift Context to Full-Stack Engineer: Execute the `generate_code.md` skill using the approved specification document.
3. Shift Context to QA Engineer: Run the `audit_code.md` skill to analyze files, fix bugs, and refine code layout.
4. Shift Context to DevOps Master: Execute the `deploy_cloud_run.md` skill to containerize and deploy the verified application.
