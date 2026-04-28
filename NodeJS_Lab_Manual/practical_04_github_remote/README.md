# Practical 4 – Remote Repository Management Using GitHub

## Objective
Explore GitHub as an online VCS platform.

## Scenario
Neha pushes her local repo to GitHub. Friend Vikram clones it and contributes. They learn distributed teamwork.

## Steps to Perform

```bash
# Step 1: Create a GitHub repository
# Go to https://github.com → New Repository → Name it "lab-project"

# Step 2: Add remote origin
git remote add origin https://github.com/<your-username>/lab-project.git

# Verify remote
git remote -v

# Step 3: Push code to GitHub
git push -u origin master
# (use 'main' if your default branch is main)

# Step 4: Clone in a new folder (simulating Vikram's machine)
cd ..
git clone https://github.com/<your-username>/lab-project.git lab-project-clone
cd lab-project-clone

# Step 5: Make a change and pull updates
echo "Vikram's contribution" >> contribution.txt
git add contribution.txt
git commit -m "Vikram: Added contribution.txt"
git push origin master

# Back on Neha's machine
cd ../lab-project
git pull origin master
```

## Expected Output
- Remote repo visible on GitHub
- Clone creates local copy
- Pull syncs latest changes

## Expected Learning
Exploring GitHub and remote collaboration.
