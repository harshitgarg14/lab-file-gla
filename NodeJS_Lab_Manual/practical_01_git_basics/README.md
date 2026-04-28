# Practical 1 – Creating and Managing Repository with Git

## Objective
Understand Version Control System and perform basic Git operations.

## Scenario
Rahul is working on a class assignment. He wants to track every stage of development using Git.

## Steps to Perform

```bash
# Step 1: Install Git (if not already installed)
# Windows: https://git-scm.com/download/win
# Ubuntu: sudo apt install git

# Step 2: Configure Git with your details
git config --global user.name "Your Name"
git config --global user.email "youremail@example.com"

# Step 3: Create a new folder
mkdir git_practical
cd git_practical

# Step 4: Initialize as Git repository
git init

# Step 5: Create multiple files and commit

echo "First file" > file1.txt
git add file1.txt
git commit -m "Commit 1: Added file1.txt"

echo "Second file" > file2.txt
git add file2.txt
git commit -m "Commit 2: Added file2.txt"

echo "Updated content" >> file1.txt
git add file1.txt
git commit -m "Commit 3: Updated file1.txt"

echo "Third file" > file3.txt
git add file3.txt
git commit -m "Commit 4: Added file3.txt"

echo "Final update" >> file2.txt
git add file2.txt
git commit -m "Commit 5: Final update to file2.txt"

# View commit history
git log --oneline
```

## Expected Output
- A local git repository with at least 5 commits
- `git log` shows all commit messages with hash IDs

## Expected Learning
Understanding why we need VCS and how to commit changes using Git.
