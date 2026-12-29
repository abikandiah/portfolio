This was a school project, built while learning about FPGA architecture. The goal was to design a circuit that performs convolutions on an image, and to understand how FPGAs implement them.

It was a way to learn **pipelined stream processing**. The parts of a circuit all run at the same time, so designing one in SystemVerilog meant thinking about where each pixel is on every clock cycle, and how data gets in and out. It was also a chance to work directly with an FPGA's **DSP blocks** and **block RAMs**, and to shape the design around what they do well.

It pairs nicely with the [FPGA RAM Mapper](/projects/fpga-ram-mapper). That project looked at FPGAs from the side of the tools, while this one was about designing a circuit to run on them.
