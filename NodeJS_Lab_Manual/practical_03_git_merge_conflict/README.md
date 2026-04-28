# Practical 3 – Git Merge Conflict Resolution

## Objective
Learn conflict handling and resolution.

## Scenario
Akash and Amit both modify the same file differently. When merging, Git reports a conflict that Akash resolves manually.

## Steps to Perform

```bash
# Setup: two branches modifying same file

# On master
echo "Hello from master" > shared.txt
git add shared.txt
git commit -m "master: added shared.txt"

# Create and switch to conflict-branch
git checkout -b conflict-branch
echo "Hello from conflict-branch" > shared.txt
git add shared.txt
git commit -m "conflict-branch: modified shared.txt"

# Switch back to master and make a change too
git checkout master
echo "Master updated line" >> shared.txt
git add shared.txt
git commit -m "master: updated shared.txt"

# Step 2: Attempt merge — this will cause conflict
git merge conflict-branch

# Step 3: Resolve conflict
# Open shared.txt — you will see conflict markers like:
# <<<<<<< HEAD
# Master updated line
# =======
# Hello from conflict-branch
# >>>>>>> conflict-branch
#
# Edit the file to keep both or choose one, then:

# Step 4: Commit the resolved version
git add shared.txt
git commit -m "Resolved merge conflict in shared.txt"

git log --oneline --graph
```

## Conflict Markers Explained
```
<<<<<<< HEAD          → Your current branch changes
=======               → Separator
>>>>>>> conflict-branch → Incoming branch changes
```
Manually edit the file to remove markers and keep desired content.

## Expected Learning
Understanding how to resolve conflicts in Git.
