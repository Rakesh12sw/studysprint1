# 03: Study mode

Status: ready-for-agent
Blocked by: 02

Show a deck's due cards, flip them, mark them right or wrong, and move them between boxes.

## Acceptance criteria

- [ ] Only due cards are shown. New cards are in box 1 and due immediately.
- [ ] A correct answer moves the card up one box, stopping at box 5. A wrong answer sends it to box 1.
- [ ] The next due date follows the new box: 1, 2, 4, 8 or 16 days for boxes 1 to 5.
