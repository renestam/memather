import { NextResponse } from "next/server";

const notSignedInResponse = NextResponse.json(
    { message: 'You are not signed in.' }, 
    { status: 401 }
);

const unexpectedResponse = NextResponse.json(
    { message: 'An unexpected error occurred while handling this request.'},
    { status: 500 },
);

export { notSignedInResponse, unexpectedResponse };
