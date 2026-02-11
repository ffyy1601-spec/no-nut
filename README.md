# 30-Day Discipline Challenge (NoFap Tracker)

A premium, dark-mode web application to help users build discipline over 30 days.

## Features
- **Daily Check-in**: Track your progress daily.
- **Inspirational Cards**: Unlock a new motivational quote every day.
- **Failure Protocol**: Failing resets the counter to Day 1 with a strict message.
- **Weekly Rewards**: Unlock badges and celebrations at milestones (Day 7, 14, 21, 28, 30).
- **Persistent Progress**: Uses browser `localStorage` to save your journey.

## Setup & Deployment

### Local Use
1. Clone the repository or download the files.
2. Open `index.html` in any modern web browser.

### GitHub Pages Deployment
1. Upload these files to a GitHub repository.
2. Go to **Settings > Pages**.
3. Select the `main` branch as the source.
4. Your site will be live at `https://yourusername.github.io/your-repo-name`.

## Resetting Progress (Debug)
To manually reset your progress:
1. Open the browser's Developer Tools (F12).
2. Go to the **Application** tab.
3. Select **Local Storage** > `file://` (or your domain).
4. Delete the key `nofap_challenge_state`.
5. Refresh the page.
