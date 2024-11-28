# Bhartiyam Website 2024-25👾

**Repository for the official website of Bhartiyam**
- The website is being built to manage and showcase Bharatiyam 25, your college fest. It will serve as a central platform for participants, organizers, and visitors to access information, register, and stay updated.

## Contribution Rules📚:

- You are not allowed to make pull requests that break the rules.
- Create a feature branch and work on it on your locally setup codebase.
- Do NOT remove other content.
- Make sure to get an issue assigned before working on it.

## Tech Stack🚀
- Frontend: React.js, HTML, CSS, JS, Bootstrap
- Backend: Node.js, Express.js
- Database: MongoDB
- Other Tools: Axios, JWT, CORS


## Getting Started🤩🤗:

**Project Setup**

- Clone it on your local machine

```terminal
git clone https://github.com/007AnupamSharma/bharatiyamWebsite.git
```

- Navigate to the project directory.

```terminal
cd bharatiyamWebsite
```

**Backend Setup**

- Create a .env file using .env.example and populate the environment variables(MONGODB URI)

  Navigate to sever directory
```terminal
cd server
```

  Install dependencies
```terminal
npm install
```

  Start the server
```terminal
npm run start
```

- The backend server will be hosted on 'https://localhost:3000'

**Frontend Setup**

  Navigate to client directory
```terminal
cd client
```

  Install dependencies
```terminal
npm install
```

  Start the server
```terminal
npm run dev
```

- The frontend server will be hosted on 'https://localhost:5173'

<br>

## Contribute💻

- Create a new branch

```markdown
git checkout -b my-new-branch
```

```markdown
git add .
```

- Commit your changes.

```markdown
git commit -m "Relevant message"
```

- Then push

```markdown
git push origin my-new-branch
```

- Create a new pull request from your forked repository

<br>

## Avoid Conflicts {Syncing your fork}

An easy way to avoid conflicts is to add an 'upstream' for your git repo, as other PRs may be merged while you're working on your branch/fork.   

```terminal
git remote add upstream https://github.com/007AnupamSharma/bharatiyamWebsite
```

You can verify that the new remote has been added by typing:

```terminal
git remote -v
```

To pull any new changes from your parent repo, simply run:

```terminal
git merge upstream/master
```

This will give you any eventual conflicts and allow you to easily solve them in your repo. It's a good idea to use it frequently in between your own commits to make sure that your repo is up to date with its parent.

# Happy Coding ❤️💻
