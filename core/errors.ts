export class NotSignedInError extends Error {
    constructor(msg?: string) {
        super(msg ?? 'User is not signed in.');

        Object.setPrototypeOf(this, NotSignedInError.prototype);
    }
}
