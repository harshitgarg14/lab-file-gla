# Practical 2 – Working with Git Branches

## Objective
Learn how branches help in parallel development.

## Scenario
Rahul wants to add an experimental feature without affecting stable code. He creates a feature-branch, works independently, and merges it back after testing.

## Steps to Perform

```bash
# Step 1: Create a new branch
git branch feature-branch

# Step 2: Switch to that branch
git checkout feature-branch
# OR (modern shorthand)
git switch feature-branch

# Step 3: Modify files and commit on the branch
echo "Feature: new login page" > feature.txt
git add feature.txt
git commit -m "Added feature.txt on feature-branch"

echo "Feature updated" >> feature.txt
git add feature.txt
git commit -m "Updated feature.txt"

# Step 4: Merge branch into master
git checkout master
git merge feature-branch

# Verify
git log --oneline --graph --all
```

## Expected Output
- Two branches: `master` and `feature-branch`
- Commits visible on feature-branch
- Successful merge into master

## Expected Learning
Hands-on with git branching workflow.
