# Note App

Simple Express note-taking API that persists notes to `./data/notes.json`.

Endpoints:
- GET /notes -> list notes
- POST /notes -> add note (JSON body: { "title": "..", "content": ".." })

Docker usage (commands used in this session):

1. Build image

   docker build -t note-app:1 .

2. Create volume

   docker volume create note-data

3. Run container (mount volume to persist notes)

   docker run -d --name note-app -p 3000:3000 -v note-data:/usr/src/app/data note-app:1

4. Add a note (example using curl):

   curl -s -X POST -H "Content-Type: application/json" -d '{"title":"Hello","content":"world"}' http://localhost:3000/notes

5. Verify notes:

   curl http://localhost:3000/notes
