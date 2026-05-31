# Skill: Deploy Cloud Run

## Objective
Containerize the verified code in `app_build/` and push it live.

## Instructions
1. Verify the presence of a target `Dockerfile` inside `app_build/`.
2. Open a local shell context and execute:
   `gcloud run deploy swingpro-ai --source ./app_build --region us-central1 --allow-unauthenticated`
3. Extract the target Service URL from the command execution stream and print it cleanly to the user chat.
