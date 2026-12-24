// Feelings: meet six feelings, then find the one that is called.
G.feelings = () =>
  meet(
    FEELINGS,
    "Tap the faces!",
    (n) => `Who is ${n}?`,
    (n) => `That one is ${n}.`,
  );
