README - Deploying AI Grammar Server on Render

Files in this ZIP:
- server.js        -> Node server configured for your Blogger domain
- package.json     -> Node package file (Render detects Node automatically)
- .env.example     -> Example environment variables file
- README.txt       -> This file

Quick Render deployment steps:
1. Create a new GitHub repo and push these files to the 'main' branch (or upload to any public Git service).
2. In Render.com -> New -> Web Service -> Public Git Repository, enter the repository URL.
3. Choose Environment: Node, Branch: main
   Build Command: npm install
   Start Command: node server.js
4. Under Environment > Environment Variables, add:
   - OPENAI_API_KEY = (your OpenAI API key)
5. Deploy. After successful deploy, Render gives you an HTTPS URL like https://ai-grammar-xxxxx.onrender.com
6. Open your client.html and replace the server URL placeholder with:
   https://your-render-url.onrender.com/api/ai-check
7. Test the widget on your Blogger page.

Notes:
- Keep your OPENAI_API_KEY secret. Do not commit the real key into public repos.
- If the model returns non-JSON, the server returns raw output in 'corrected' field for debugging.
