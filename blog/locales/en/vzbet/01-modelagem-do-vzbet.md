In an amateur football prediction pool, the debate usually comes after the match: who submitted on time, who predicted the result and how the standings changed. I wanted to model those rules without money, wallets or payments.

## The rules live outside the interface

The database represents competitions, matches, participants and predictions. A result can only score predictions for that match, and kickoff time defines when submissions close.

I isolated the score comparison in a function that takes a prediction and the result. I can test exact matches, misses and combinations independently of the frontend and database. The model treats single and multiple predictions differently.

## The standings must update as a unit

When a match is finalized, its result and points must remain consistent. The use case calculates points and records completion atomically, so a failure cannot leave the standings half-updated. Retrying the operation must not award points for the same match twice.

The documented study covers domain modeling with NestJS, Prisma, PostgreSQL and a React frontend. It remains a software study without a wagering operation or a hosted service.
