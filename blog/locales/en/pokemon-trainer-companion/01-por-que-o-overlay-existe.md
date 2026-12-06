I wanted to look up information while staying in the game, without hunting for a screenshot in the gallery. The interesting part was how to obtain and interpret that information.

## From frame to context

The prototype uses screen capture authorized by Android. Optical character recognition runs on the device, trying to extract fields such as species, CP and HP. The app decides which results it can display. For additional analysis, the design uses the extracted text in place of the full image.

Separating capture, recognition and interpretation showed where each error originates. If OCR returns incomplete text, the backend cannot guarantee what was in the image. The output needs to allow for uncertainty, and a change of screen should be treated as a change of context.

## What the prototype showed

The study combined React Native, native Android code and a NestJS backend. Capture was checked in the emulator. The tests reported on a physical device covered the app screens and lookup feature. Wider validation of the complete overlay across devices remains outside that evidence.

I closed the project as an integration prototype, with a documented workflow, each component's role and the limits of its tests.
