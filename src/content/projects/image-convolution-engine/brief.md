# Image Convolution Engine: brief

Questionnaire answers for the write-up. Ignored by the build.

Source: private, supplied as a local archive.

## Part 1

1. **Work or Personal?** Personal.
2. **When?** 2026, finished.
3. **Problem / why?** A school project for learning: "to design a hardware circuit to perform convolutions on a 2D image, using FPGA DSP and BRAM IP implementations, for streaming processing", and "to understand and learn how FPGAs implement convolution engines and how they can be mass produced on a single FPGA, input/output, etc." It was also about building and designing a SystemVerilog circuit and learning pipelined stream processing.
4. **Role?** Solo. No AI assistance.
5. **Most proud of?** "Nothing in particular, just convolution engine on an FPGA with block IPs DSP, BRAMs."
6. **Numbers?** None needed, just like the FPGA RAM Mapper.
7. **Live link?** None.
8. **Write-up, case study, or both?** Write-up only, like the FPGA RAM Mapper.
9. **Anything to leave out?** Same as the FPGA RAM Mapper: all school details, apart from saying it was a school project. Don't name the chip family or the supporting tools.
10. **Related projects?** FPGA RAM Mapper, linked in both directions. Treat the two pages very similarly.

## Part 2

1. **Which decisions are worth featuring?** Four were suggested, with no objection:
   - Single line buffer: two rows of the image packed into one block RAM, one entry per column, so each pixel needs one read and one write.
   - Filter symmetry: pixels that share a coefficient are added first, cutting nine multiplications to six.
   - DSP blocks only multiply: the additions stay outside in separate pipeline steps, which let the circuit run faster for some extra logic.
   - Valid/ready handshake: the pipeline stalls when the consumer isn't ready, without losing pixels.
2. **Many engines on one FPGA?** "Only mention how each engine is small, independent and can be instantiated in parallel, nothing about blocks running out or the estimate, only that it can be recreated on the FPGA to process multiple images or whatnot."
3. **Leave out the CPU and GPU comparison?** Yes.
4. **SystemVerilog badge color?** "Whichever matches SystemVerilog the most."

## Direction

- Keep the page short and modest: a learning project, not a showcase.
- Call the supported filters "symmetric filters". The part that does the arithmetic is the "Convolution Core"; "engine" means the whole circuit.
- Images are padded before they reach the engine; it expects padded input.
- No case study: it was a 1–2 week school project, so one plain sentence in the Overview covers it.
- The path of a pixel through the engine (window, multiply, sum) is the centre of the page.
