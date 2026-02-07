# Todo CLI App

Simple command-line Todo manager built with Python.

## Commands
Run with:  
`python -m src.app <command>`

- `add "<title>" [--priority low/medium/high] [--due date]`  
  Example: `python -m src.app add "Buy groceries" --priority high`

- `list`  
  Show all todos

- `complete <id>`  
  Mark todo as done  
  Example: `python -m src.app complete 1`

- `delete <id>`  
  Remove todo  
  Example: `python -m src.app delete 1`

- `help`  
  Show this help message

## Features
- Tasks saved permanently in `tasks.json` (survives restart)
- Sequential IDs starting from 1
- Status tracking: Pending / Complete
- Basic input validation

## How to Run
1. Open PowerShell  
2. Go to project folder:  
   `cd "C:\Users\A.K Com\Desktop\todo-claude-app"`

3. Examples:
   - Add task: `python -m src.app add "Study Python"`
   - View list: `python -m src.app list`
   - Complete: `python -m src.app complete 1`
   - Delete: `python -m src.app delete 1`

Enjoy managing your daily tasks! 🚀