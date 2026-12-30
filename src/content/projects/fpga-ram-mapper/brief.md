# FPGA RAM Mapper: brief

Questionnaire answers for the write-up. Ignored by the build.

Source: private, supplied as a local archive.

## Part 1

1. **Work or Personal?** Personal.
2. **When?** 2026, finished.
3. **Problem / why?** "For learning purposes and understanding how FPGAs map the RTL / SystemVerilog memory into the physical RAMs present in the FPGA." It was a project for learning how FPGA CAD tools map the logical memory that a circuit needs to the physical RAMs in the hardware.
4. **Role?** Solo. No AI assistance, no starter code.
5. **Most proud of?** "Nothing in particular."
6. **Numbers?** None. "Just want a simple modest description, no need for numbers."
7. **Live link?** None.
8. **Write-up, case study, or both?** Write-up only.
9. **Anything to leave out?** All school details. The only mention allowed is that it was a school project while learning about FPGA architecture. Focus on the project, the implementation, the C++ and the technical ideas.
10. **Related projects?** None.

## Part 2

1. **Which decisions are worth featuring?** All three:
   - Live resource tracking: mappings are priced against what the circuit has free at that point, with the most expensive memories placed first.
   - Reusing padding blocks: logic blocks added only to satisfy the chip's area ratios are reused later as LUTRAM.
   - Tiling cost: "1-2 sentences since the idea of tiling RAMs is important overall and is a key part to the RAM selection process."
2. **Include any architecture exploration?** No. "Only the project and the technical decisions and ideas."
3. **Keep it generic?** Yes. Don't name the chip family, exact RAM sizes, test inputs or supporting tools. Say "a commercial-style FPGA architecture".
4. **Case study material?** Nothing specific about what was hard, surprising or enjoyable. Overall the project was neat, a way to dive more into C++ and FPGAs, and to learn and think about how FPGAs map logic and memory physically.

## Direction

Revised after the first version. Where this differs from Part 2, this wins.

- Keep the page short and modest: a learning project, not a showcase.
- Stay high level. Describe the core idea (logical RAMs mapped to physical RAMs), not the tool's internal design or its algorithm step by step.
- Give some technical detail on the memories: ports, widths and depth.
- Mention block RAM and LUTRAM without explaining how LUTRAM works.
- Cover the configurable FPGA RAM architectures in a few sentences, with an example in words. Any sizes on the page are illustrative, not the preset's.
- Left out: placing the most expensive memories first, and reusing padding blocks as LUTRAM.
- The aim is to use as little FPGA area as possible.
- Say it was a school project to explore how FPGA CAD tools work. Don't mention that it was short.
- Badges: C++, CMake and FPGA.
- No case study.
