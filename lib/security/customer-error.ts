/**
 * An error whose message is written for the shopper (Slovenian, no internals).
 * Anything else that reaches an API route boundary is logged on the server and
 * replaced with a general message.
 */
export class CustomerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CustomerError";
  }
}
