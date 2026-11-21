export class SeatConflictError extends Error {
  constructor() {
    super("Some of your seats were just booked. Please choose another seat.");
  }
}

export class StorageBusyError extends Error {
  constructor() {
    super("This screening is busy. Please try again in a moment.");
  }
}
