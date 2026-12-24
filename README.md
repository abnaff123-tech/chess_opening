# Chess Opening Trainer

A browser app for learning and drilling chess openings.

## Openings

- **As White:** Ponziani, Italian Game, Vienna, Scotch, Anti-Scandinavian
- **As Black:** Caro-Kann, King’s Indian, Scandinavian

## Features

- **Learn:** step through variations with move explanations and a move tree.
- **Drill:** play the moves from memory, with hints and reveals.
- **Review:** lines you miss are queued under “Review due”. Clean reviews push a line further out (1, 3, 7, 14, then 30 days).
- **Coach bot:** explains moves and answers questions. It only works when the page runs as a Claude artifact.

## Running it

Open `index.html` in a browser. There is no build step. An internet connection is needed to load [chess.js](https://github.com/jhlywa/chess.js) 0.10.3 from cdnjs.

Progress is saved in your browser’s local storage. “Clear saved progress” resets it.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page layout |
| `styles.css` | Styles and piece images |
| `script.js` | Opening lines and app logic |

To add or edit lines, change the `DATA` object near the top of `script.js`.

## Credits

Chess pieces: Cburnett set by Colin M.L. Burnett (GPLv2+), from chessground.
